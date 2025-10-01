import express, { Request, Response } from "express";
import appointmentRoutes from "./routes/appointmentRoutes";
import customerRoutes from "./routes/customerRoutes";
import adminRoutes from "./routes/adminRoutes";
import { query } from "./config/db";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/admins", adminRoutes);
app.use("/appointments", appointmentRoutes);
app.use("/customers", customerRoutes);

app.get("/", (req: Request, res: Response) => {
  res.send("✅ Nail Salon API is running!");
});

query("SELECT NOW()")
  .then((res) => {
    console.log("✅ Database connected at:", res.rows[0].now);
  })
  .catch((err) => {
    console.error("❌ Database connection failed:", err);
  });

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
