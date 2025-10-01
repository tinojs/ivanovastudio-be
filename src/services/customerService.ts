import { query } from "../config/db";

export interface CustomerInput {
  name: string;
  phone: string;
  email: string;
  description?: string;
}

export interface CustomerUpdateInput {
  name?: string;
  phone?: string;
  email?: string;
  description?: string;
}

// CREATE customer
export const addCustomer = async (input: CustomerInput) => {
  const customerResult = await query(
    `INSERT INTO customers (insert_date) VALUES (NOW()) RETURNING customer_id`
  );

  const customerId = customerResult.rows[0].customer_id;

  const detailsResult = await query(
    `
    INSERT INTO customer_details (customer_id, customer_name, customer_phone, customer_email, customer_description)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
    `,
    [
      customerId,
      input.name,
      input.phone,
      input.email,
      input.description ?? null,
    ]
  );

  return detailsResult.rows[0];
};

// GET all customers
export const getAllCustomers = async () => {
  const result = await query(
    `
    SELECT c.customer_id,
           c.insert_date,
           cd.customer_detail_id,
           cd.customer_name,
           cd.customer_phone,
           cd.customer_email,
           cd.customer_description
    FROM customers c
    JOIN customer_details cd ON c.customer_id = cd.customer_id
    ORDER BY cd.customer_name ASC
    `
  );

  return result.rows;
};

// GET customer by ID
export const getCustomerById = async (customerId: number) => {
  const result = await query(
    `
    SELECT c.customer_id,
           c.insert_date,
           cd.customer_detail_id,
           cd.customer_name,
           cd.customer_phone,
           cd.customer_email,
           cd.customer_description
    FROM customers c
    JOIN customer_details cd ON c.customer_id = cd.customer_id
    WHERE c.customer_id = $1
    `,
    [customerId]
  );

  return result.rows[0];
};

// UPDATE customer
export const updateCustomer = async (
  customerId: number,
  input: CustomerUpdateInput
) => {
  const result = await query(
    `
    UPDATE customer_details
    SET customer_name = COALESCE($1, customer_name),
        customer_phone = COALESCE($2, customer_phone),
        customer_email = COALESCE($3, customer_email),
        customer_description = COALESCE($4, customer_description)
    WHERE customer_id = $5
    RETURNING *;
    `,
    [
      input.name ?? null,
      input.phone ?? null,
      input.email ?? null,
      input.description ?? null,
      customerId,
    ]
  );

  return result.rows[0];
};

// DELETE customer
export const deleteCustomer = async (customerId: number) => {
  const result = await query(
    `
    DELETE FROM customers WHERE customer_id = $1 RETURNING *;
    `,
    [customerId]
  );

  return result.rows[0];
};
