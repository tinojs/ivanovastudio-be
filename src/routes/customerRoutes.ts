import { Router } from "express";
import {
  addCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
} from "../controllers/customerController";

const router = Router();

// CREATE customer
router.post("/", addCustomer);

// GET all customers
router.get("/", getAllCustomers);

// GET customer by ID
router.get("/:id", getCustomerById);

// UPDATE customer
router.put("/:id", updateCustomer);

// DELETE customer
router.delete("/:id", deleteCustomer);

export default router;
