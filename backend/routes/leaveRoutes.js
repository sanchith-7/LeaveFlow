
const express = require("express");
const router = express.Router();

const Leave = require("../models/Leave");
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");

// All routes require login
router.use(protect);

// Apply for leave
router.post("/apply", async (req, res) => {
    try {
        const { leaveType, startDate, endDate, reason } = req.body;

        if (!leaveType || !startDate || !endDate || !reason) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        const start = new Date(startDate);
        const end = new Date(endDate);

        if (
            Number.isNaN(start.getTime()) ||
            Number.isNaN(end.getTime()) ||
            start > end
        ) {
            return res.status(400).json({
                message: "Invalid leave dates."
            });
        }

        // Check for overlapping pending or approved requests
        const overlappingLeave = await Leave.findOne({
            employee: req.user._id,
            status: { $in: ["Pending", "Approved"] },
            startDate: { $lte: end },
            endDate: { $gte: start }
        });

        if (overlappingLeave) {
            return res.status(400).json({
                message: "You already have a leave request for these dates."
            });
        }

        const leave = await Leave.create({
            employee: req.user._id,
            leaveType,
            startDate: start,
            endDate: end,
            reason
        });

        res.status(201).json({
            message: "Leave application submitted successfully.",
            leave
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// View personal leave history
router.get("/my-leaves", async (req, res) => {
    try {
        const leaves = await Leave.find({
            employee: req.user._id
        }).sort({ createdAt: -1 });

        res.json(leaves);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Check leave balance
router.get("/balance", async (req, res) => {
    try {
        const user = await User.findById(req.user._id)
            .select("leaveBalance");

        res.json({
            leaveBalance: user.leaveBalance
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Cancel pending leave request
router.delete("/:id", async (req, res) => {
    try {
        const leave = await Leave.findOne({
            _id: req.params.id,
            employee: req.user._id,
            status: "Pending"
        });

        if (!leave) {
            return res.status(404).json({
                message: "Pending leave request not found."
            });
        }

        await leave.deleteOne();

        res.json({
            message: "Leave request cancelled successfully."
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
