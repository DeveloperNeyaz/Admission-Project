import express from "express";
const app = express();

//Dotenv
import dotenv from "dotenv";
dotenv.config();

import cookieParser from "cookie-parser";

//Middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

import { AdmissionJwt } from "./middleware/AdmissionJwt.js";

//DB
import { AdmissionDBConnect } from "./config/AdmissionDB.js";
AdmissionDBConnect();

//routes
import { AdmissionRoutes } from "./routes/Admission.routes.js";
app.use(AdmissionRoutes);

//Server
const Port = process.env.AdmissionPort;
app.listen(Port, () => {
  console.log(`Admission Server Connected To Port ${Port}`);
});
