import { Router } from "express";
import { registerUser, getAllUsers } from "../controllers/user.controller.js";

const router = Router();

router.post("/register", registerUser);
router.get("/allUsers", getAllUsers);

export default router;
