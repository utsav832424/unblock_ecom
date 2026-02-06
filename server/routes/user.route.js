import express from "express";
import { createUser, loginUser,getUserProfile,getAllUsers, logoutUser } from "../controllers/user.controller.js";
import { verifyToken } from "../utils/token_verify.js";


const router = express.Router();

router.post("/register",createUser)
router.post("/login",loginUser)
router.get("/profile",getUserProfile)
router.get("/getusers",verifyToken,getAllUsers)
router.post("/logout",verifyToken,logoutUser);

export default router