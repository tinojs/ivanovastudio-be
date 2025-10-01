import { Router } from "express";
import {
  addAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
} from "../controllers/appointmentController";

const router = Router();

// CREATE appointment
router.post("/", addAppointment);

// GET all appointments
router.get("/", getAllAppointments);

// GET single appointment by ID
router.get("/:id", getAppointmentById);

// UPDATE appointment
router.put("/:id", updateAppointment);

// DELETE appointment
router.delete("/:id", deleteAppointment);

export default router;
