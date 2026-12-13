
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const resetAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const admin = await User.findOne({
            email: process.env.ADMIN_EMAIL
        });

        if (!admin) {
            console.log("Admin account not found.");
            return;
        }

        admin.password = await bcrypt.hash(
            process.env.ADMIN_PASSWORD,
            10
        );

        admin.role = "admin";

        await admin.save();

        console.log("Admin password reset successfully!");
    } catch (error) {
        console.error(error.message);
    } finally {
        await mongoose.disconnect();
    }
};

resetAdmin();
