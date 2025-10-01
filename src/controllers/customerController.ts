import { Request, Response } from "express";
import { customerSchema } from "../validations/customerSchema";
import {
  addCustomer as addCustomerService,
  getAllCustomers as getAllCustomersService,
  getCustomerById as getCustomerByIdService,
  updateCustomer as updateCustomerService,
  deleteCustomer as deleteCustomerService,
  CustomerUpdateInput,
} from "../services/customerService";

// CREATE customer
export const addCustomer = async (req: Request, res: Response) => {
  try {
    const data = customerSchema.parse(req.body);

    const newCustomer = await addCustomerService(data);

    return res.status(201).json(newCustomer);
  } catch (error: any) {
    if (error.name === "ZodError") {
      return res.status(400).json({ error: error.errors });
    }
    console.error("Error creating customer:", error);
    return res.status(500).json({ error: "Something went wrong" });
  }
};

// GET all customers
export const getAllCustomers = async (_req: Request, res: Response) => {
  try {
    const customers = await getAllCustomersService();
    return res.status(200).json(customers);
  } catch (error) {
    console.error("Error fetching customers:", error);
    return res.status(500).json({ error: "Something went wrong" });
  }
};

// GET customer by ID
export const getCustomerById = async (req: Request, res: Response) => {
  try {
    const customerId = Number(req.params.id);
    if (isNaN(customerId)) return res.status(400).json({ error: "Invalid ID" });

    const customer = await getCustomerByIdService(customerId);

    if (!customer) return res.status(404).json({ error: "Customer not found" });

    return res.status(200).json(customer);
  } catch (error) {
    console.error("Error fetching customer:", error);
    return res.status(500).json({ error: "Something went wrong" });
  }
};

// UPDATE customer
export const updateCustomer = async (req: Request, res: Response) => {
  try {
    const customerId = Number(req.params.id);
    if (isNaN(customerId)) return res.status(400).json({ error: "Invalid ID" });

    const data: CustomerUpdateInput = req.body;

    const updatedCustomer = await updateCustomerService(customerId, data);

    if (!updatedCustomer)
      return res.status(404).json({ error: "Customer not found" });

    return res.status(200).json(updatedCustomer);
  } catch (error) {
    console.error("Error updating customer:", error);
    return res.status(500).json({ error: "Something went wrong" });
  }
};

// DELETE customer
export const deleteCustomer = async (req: Request, res: Response) => {
  try {
    const customerId = Number(req.params.id);
    if (isNaN(customerId)) return res.status(400).json({ error: "Invalid ID" });

    const deletedCustomer = await deleteCustomerService(customerId);

    if (!deletedCustomer)
      return res.status(404).json({ error: "Customer not found" });

    return res.status(200).json(deletedCustomer);
  } catch (error) {
    console.error("Error deleting customer:", error);
    return res.status(500).json({ error: "Something went wrong" });
  }
};
