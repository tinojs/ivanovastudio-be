import { query, withTransaction } from "../config/db";
import bcrypt from "bcryptjs";

export interface AdminRegisterInput {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface AdminUpdateInput {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
}

// REGISTER admin
export const registerAdmin = async (input: AdminRegisterInput) => {
  return await withTransaction(async (client) => {
    // 1. Insert into admins table
    const adminResult = await client.query(
      `INSERT INTO ivanovastudio.admins (insert_date) 
       VALUES (NOW()) 
       RETURNING admin_id`
    );

    const adminId = adminResult.rows[0].admin_id;

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(input.password, 10);

    // 3. Insert into admin_details
    const detailsResult = await client.query(
      `INSERT INTO ivanovastudio.admin_details 
       (admin_id, admin_name, admin_email, admin_phone, admin_password)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [adminId, input.name, input.email, input.phone, hashedPassword]
    );

    // Return the new admin details
    return detailsResult.rows[0];
  });
};

// FIND admin by email
export const findAdminByEmail = async (email: string) => {
  const result = await query(
    `SELECT * FROM ivanovastudio.admin_details WHERE admin_email = $1`,
    [email]
  );
  return result.rows[0];
};

// UPDATE admin
export const updateAdmin = async (adminId: number, input: AdminUpdateInput) => {
  let hashedPassword = null;
  if (input.password) {
    hashedPassword = await bcrypt.hash(input.password, 10);
  }

  const result = await query(
    `
    UPDATE ivanovastudio.admin_details
    SET admin_name = COALESCE($1, admin_name),
        admin_email = COALESCE($2, admin_email),
        admin_phone = COALESCE($3, admin_phone),
        admin_password = COALESCE($4, admin_password)
    WHERE admin_id = $5
    RETURNING *
    `,
    [
      input.name ?? null,
      input.email ?? null,
      input.phone ?? null,
      hashedPassword ?? null,
      adminId,
    ]
  );

  return result.rows[0];
};
