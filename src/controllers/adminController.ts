import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import {
  adminRegisterSchema,
  adminLoginSchema,
  adminUpdateSchema,
} from "../validations/adminSchema";
import {
  registerAdmin,
  findAdminByEmail,
  updateAdmin,
} from "../services/adminService";

const JWT_SECRET = process.env.JWT_ACCESS_SECRET || "supersecret";

// REGISTER
export const register = async (req: Request, res: Response) => {
  try {
    const data = adminRegisterSchema.parse(req.body);
    const admin = await registerAdmin(data);
    res.status(201).json({ message: "Admin registered successfully", admin });
  } catch (error: any) {
    if (error.name === "ZodError") {
      return res.status(400).json({ error: error.errors });
    }
    console.error("Register error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
};

// LOGIN
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = adminLoginSchema.parse(req.body);
    const admin = await findAdminByEmail(email);

    if (!admin)
      return res.status(401).json({ error: "Invalid email or password" });

    const validPassword = await bcrypt.compare(password, admin.admin_password);
    if (!validPassword)
      return res.status(401).json({ error: "Invalid email or password" });

    const token = jwt.sign(
      { id: admin.admin_id, email: admin.admin_email },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ message: "Login successful", token });
  } catch (error: any) {
    if (error.name === "ZodError") {
      return res.status(400).json({ error: error.errors });
    }
    console.error("Login error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
};

// LOGOUT
export const logout = async (_req: Request, res: Response) => {
  res.json({ message: "Logged out successfully (delete token on client)" });
};

// UPDATE PROFILE
export const updateProfile = async (req: Request, res: Response) => {
  try {
    const adminId = parseInt(req.params.id, 10);
    const data = adminUpdateSchema.parse(req.body);

    const updatedAdmin = await updateAdmin(adminId, data);
    if (!updatedAdmin)
      return res.status(404).json({ error: "Admin not found" });

    res.json({ message: "Profile updated successfully", admin: updatedAdmin });
  } catch (error: any) {
    if (error.name === "ZodError") {
      return res.status(400).json({ error: error.errors });
    }
    console.error("Update profile error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
};
