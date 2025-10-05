import { PoolClient } from "pg";
import { query, withTransaction } from "../config/db";

export interface Appointment {
  customerId: number;
  date: string;
  time: string;
  description?: string;
}

export interface AppointmentUpdateInput {
  customerId?: number;
  date?: string;
  time?: string;
  description?: string;
}

//  CREATE APPOINTMENT
export const addAppointment = async (input: Appointment) => {
  return await withTransaction(async (client: PoolClient) => {
    // Insert into appointments
    const appointmentResult = await client.query(
      `INSERT INTO ivanovastudio.appointments (insert_date) 
       VALUES (NOW()) 
       RETURNING appointment_id`
    );

    const appointmentId = appointmentResult.rows[0].appointment_id;

    // Insert into appointments_details
    const detailsResult = await client.query(
      `
      INSERT INTO ivanovastudio.appointments_details 
        (appointment_id, appointment_customer_id, appointment_date, appointment_time, appointment_description)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *;
      `,
      [
        appointmentId,
        input.customerId,
        input.date,
        input.time,
        input.description ?? null,
      ]
    );

    return detailsResult.rows[0]; // ✅ if we reach here, both inserts succeed
  });
};

// GET ALL APPOINTMENTS
export const getAllAppointments = async () => {
  const result = await query(
    `
    SELECT ad.appointment_details_id,
           a.appointment_id,
           ad.appointment_customer_id,
           ad.appointment_date,
           ad.appointment_time,
           ad.appointment_description,
           c.customer_id,
           cd.customer_name,
           cd.customer_email,
           cd.customer_phone
    FROM ivanovastudio.appointments_details ad
    JOIN ivanovastudio.appointments a ON ad.appointment_id = a.appointment_id
    JOIN ivanovastudio.customers c ON ad.appointment_customer_id = c.customer_id
    JOIN ivanovastudio.customer_details cd ON c.customer_id = cd.customer_id
    ORDER BY ad.appointment_date ASC, ad.appointment_time ASC
    `
  );
  return result.rows;
};

// GET APPOINTMENT BY ID
export const getAppointmentById = async (appointmentDetailId: number) => {
  const result = await query(
    `
    SELECT ad.appointment_details_id,
           a.appointment_id,
           ad.appointment_customer_id,
           ad.appointment_date,
           ad.appointment_time,
           ad.appointment_desctiprion,
           c.customer_id,
           cd.customer_name,
           cd.customer_email,
           cd.customer_phone
    FROM ivanovastudio.appointments_details ad
    JOIN ivanovastudio.appointments a ON ad.appointment_id = a.appointment_id
    JOIN ivanovastudio.customers c ON ad.appointment_customer_id = c.customer_id
    JOIN ivanovastudio.customer_details cd ON c.customer_id = cd.customer_id
    WHERE ad.appointment_details_id = $1
    `,
    [appointmentDetailId]
  );

  return result.rows[0];
};

// UPDATE APPPOINTMENT
export const updateAppointment = async (
  appointmentDetailId: number,
  input: AppointmentUpdateInput
) => {
  const result = await query(
    `
    UPDATE ivanovastudio.appointments_details
    SET appointment_customer_id = COALESCE($1, appointment_customer_id),
        appointmnet_date = COALESCE($2, appointmnet_date),
        appointmnet_time = COALESCE($3, appointmnet_time),
        appointmnet_desctiprion = COALESCE($4, appointmnet_desctiprion)
    WHERE appointment_details_id = $5
    RETURNING *
    `,
    [
      input.customerId ?? null,
      input.date ?? null,
      input.time ?? null,
      input.description ?? null,
      appointmentDetailId,
    ]
  );

  return result.rows[0];
};

// DELETE APPOINTMENT
export const deleteAppointment = async (appointmentDetailId: number) => {
  const result = await query(
    `
    DELETE FROM ivanovastudio.appointments_details
    WHERE appointment_details_id = $1
    RETURNING *
    `,
    [appointmentDetailId]
  );

  return result.rows[0];
};
