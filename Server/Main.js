import express from "express";
import cors from "cors";
import loginRoutes from "./routes/Login.js";
import signUpRoutes from "./routes/SignUp.js";
import loginCompanyRoutes from "./routes/LoginCompany.js";
import signUpCompanyRoutes from "./routes/signUpCompany.js";
import connectDB from "./db.js";
import cookieParser from "cookie-parser";
import { check_auth } from "./middleware/check_auth.js";
import { check_authAdmin } from "./middleware/check_authAdmin.js";
import adminRoutes from "./routes/admin.js";
import userRoutes from "./routes/user.js";
import companyRoutes from "./routes/company.js";
import dotenv from "dotenv";

connectDB();
const app = express();
const allowedOrigins = [
  "http://localhost:5173",
  "https://drivevertise.hu", // kesobbre
  "https://admin.drivevertise.hu", //is
];
dotenv.config();

app.use(cookieParser());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use("/api", loginRoutes);
app.use("/api/signUp", signUpRoutes);

app.use("/api", loginCompanyRoutes);
app.use("/api/signUpCompany", signUpCompanyRoutes);

app.use("/api/check_auth", check_auth);

app.use("/api/check_authAdmin", check_authAdmin);

app.use("/api/dashboard", userRoutes);

app.use("/api/company/dashboard", companyRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/message", companyRoutes);

app.listen(3000, () => {
  console.log("The server is running on port 3000");
});
