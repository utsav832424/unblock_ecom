import pool from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from 'dotenv';

config();

export const createUser = async (req,res)=>{
    try {
        const { name, email, password } = req.body;
        const role = "user"
        const existingUser = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (existingUser.rows.length > 0) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await pool.query("INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)", [name, email, hashedPassword, role]);
        res.status(201).json({ message: "User created successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error creating user", error });
    }
}

export const loginUser = async (req,res)=>{
    try {
        const { email, password } = req.body;
        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (user.rows.length === 0) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const validPassword = await bcrypt.compare(password, user.rows[0].password); 
        if (!validPassword) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: user.rows[0].id, email: user.rows[0].email, role: user.rows[0].role }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.status(200).json({ message: "Login successful", user: user.rows[0], token });
    } catch (error) {
        res.status(500).json({ message: "Error logging in", error });
    }
}

export const getUserProfile = async (req,res)=>{
    try {
        const user = await pool.query("SELECT id, name, email, role FROM users WHERE id = $1", [req.user.id]);
        if (user.rows.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ user: user.rows[0] });
    } catch (error) {
        res.status(500).json({ message: "Error fetching user profile", error });
    }
}

export const getAllUsers = async (req,res)=>{
    try {
        const role = req.user.role;
        if (role != "admin") {
            res.status(401).json({ message: "Unauthorized to view users" });
        }
        const users = await pool.query("SELECT id, name, email, role FROM users");
        res.status(200).json({ users: users.rows });
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error });
    }
}

export const logoutUser = async (req,res)=>{
    try {
        const role = req.user.role;
        if (role != "admin" && role != "user") {
            res.status(401).json({ message: "Unauthorized to logout" });
        }
        res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        res.status(500).json({ message: "Error logging out", error });
    }
}