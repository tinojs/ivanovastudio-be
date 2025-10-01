import { Router } from "express";
import {
  register,
  login,
  logout,
  updateProfile,
} from "../controllers/adminController";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.put("/:id", authMiddleware, updateProfile); // protected route

export default router;
