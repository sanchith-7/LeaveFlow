
const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Leave = require("../models/Leave");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// All routes below require admin login
router.use(protect, adminOnly);

// Dashboard statistics
router.get("/dashboard", async (req, res) => {
    try {
        const totalEmployees = await User.countDocuments({ role: "employee" });
        const totalLeaves = await Leave.countDocuments();
        const pendingLeaves = await Leave.countDocuments({ status: "Pending" });
        const approvedLeaves = await Leave.countDocuments({ status: "Approved" });

        res.json({
            totalEmployees,
            totalLeaves,
            pendingLeaves,
            approvedLeaves
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all employees
router.get("/employees", async (req, res) => {
    try {
        const employees = await User.find({ role: "employee" })
            .select("-password");

        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all leave requests
router.get("/leaves", async (req, res) => {
    try {
        const leaves = await Leave.find()
            .populate("employee", "name email")
            .sort({ createdAt: -1 });

        res.json(leaves);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Approve or reject leave
router.put("/leaves/:id", async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Approved", "Rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid leave status." });
        }

        const leave = await Leave.findById(req.params.id);

        if (!leave) {
            return res.status(404).json({ message: "Leave request not found." });
        }

        if (leave.status !== "Pending") {
            return res.status(400).json({ message: "Request already processed." });
        }

        const employee = await User.findById(leave.employee);

        if (!employee) {
            return res.status(404).json({ message: "Employee not found." });
        }

        if (status === "Approved") {
            const days = Math.ceil(
                (leave.endDate - leave.startDate) / (1000 * 60 * 60 * 24)
            ) + 1;

            if (employee.leaveBalance < days) {
                return res.status(400).json({
                    message: "Insufficient leave balance."
                });
            }

            employee.leaveBalance -= days;
            await employee.save();
        }

        leave.status = status;
        await leave.save();

        res.json({
            message: `Leave ${status.toLowerCase()} successfully.`,
            leave
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
