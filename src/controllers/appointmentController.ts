import { Request, Response } from "express";
import { appointmentSchema } from "../validations/appointmentSchema";
import {
  addAppointment as addAppointmentService,
  getAllAppointments as getAllAppointmentsService,
  getAppointmentById as getAppointmentByIdService,
  updateAppointment as updateAppointmentService,
  deleteAppointment as deleteAppointmentService,
  AppointmentUpdateInput,
} from "../services/appointmentService";

// CREATE appointment
export const addAppointment = async (req: Request, res: Response) => {
  try {
    // Validate request body
    const data = appointmentSchema.parse(req.body);

    // Call service to insert appointment
    const newAppointment = await addAppointmentService({
      customerId: Number(data.customerId),
      date:
        typeof data.date === "object" && data.date instanceof Date
          ? data.date.toISOString().split("T")[0]
          : data.date,
      time: data.time,
      description: data.description,
    });

    return res.status(201).json(newAppointment);
  } catch (error: any) {
    if (error.name === "ZodError") {
      return res.status(400).json({ error: error.errors });
    }
    console.error("Error creating appointment:", error);
    return res.status(500).json({ error: "Something went wrong" });
  }
};

// GET all appointments
export const getAllAppointments = async (_req: Request, res: Response) => {
  try {
    const appointments = await getAllAppointmentsService();
    return res.status(200).json(appointments);
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return res.status(500).json({ error: "Something went wrong" });
  }
};

// GET appointment by ID
export const getAppointmentById = async (req: Request, res: Response) => {
  try {
    const appointmentDetailId = Number(req.params.id);
    if (isNaN(appointmentDetailId)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const appointment = await getAppointmentByIdService(appointmentDetailId);

    if (!appointment) {
      return res.status(404).json({ error: "Appointment not found" });
    }

    return res.status(200).json(appointment);
  } catch (error) {
    console.error("Error fetching appointment:", error);
    return res.status(500).json({ error: "Something went wrong" });
  }
};

// UPDATE appointment
export const updateAppointment = async (req: Request, res: Response) => {
  try {
    const appointmentDetailId = Number(req.params.id);
    if (isNaN(appointmentDetailId)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const data: AppointmentUpdateInput = req.body;

    const updatedAppointment = await updateAppointmentService(
      appointmentDetailId,
      data
    );

    if (!updatedAppointment) {
      return res.status(404).json({ error: "Appointment not found" });
    }

    return res.status(200).json(updatedAppointment);
  } catch (error) {
    console.error("Error updating appointment:", error);
    return res.status(500).json({ error: "Something went wrong" });
  }
};

// DELETE appointment
export const deleteAppointment = async (req: Request, res: Response) => {
  try {
    const appointmentDetailId = Number(req.params.id);
    if (isNaN(appointmentDetailId)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const deletedAppointment = await deleteAppointmentService(
      appointmentDetailId
    );

    if (!deletedAppointment) {
      return res.status(404).json({ error: "Appointment not found" });
    }

    return res.status(200).json(deletedAppointment);
  } catch (error) {
    console.error("Error deleting appointment:", error);
    return res.status(500).json({ error: "Something went wrong" });
  }
};
