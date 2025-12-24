// Routes/userRoutes.js
import express from "express";
import { registerUser } from "../Controller/userController.js";
import { loginUser } from "../Controller/userController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;
