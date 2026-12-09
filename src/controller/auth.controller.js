
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const userModel = require("../models/auth.model");

async function authControllerRegister(req, res) {
    try {
        const { userName, password } = req.body;

        const users = await userModel.findOne({
            userName: userName
        });

        if (users) {
            return res.status(409).json({
                message: "User is already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await userModel.create({
            userName: userName,
            password: hashedPassword
        });

        // Generate JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET
        );

        // Set cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        });

        return res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}


async function authControllerLogin(req, res) {
    try {
        const { userName, password } = req.body;

        const users = await userModel.findOne({
            userName: userName
        });

        if (!users) {
            return res.status(404).json({
                message: "User is not registered"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            users.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            { id: users._id },
            process.env.JWT_SECRET
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        });

        return res.status(200).json({
            message: "User logged in successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

module.exports = {
    authControllerRegister,
    authControllerLogin
};