import express from "express";
const app = express();

import cookieParser from "cookie-parser";
app.use(cookieParser());

//Dotenv
import dotenv from "dotenv";
dotenv.config();

//Middleware
app.set("views engine", "ejs");
app.use(express.urlencoded({ extended: true }));

//DB
import { Auhen_AuthoDB } from "./config/Authen&Autho-DB.js";
Auhen_AuthoDB();

//routes
import { Authen_Autho_Routes } from "./routes/Authen&Autho.routes.js";
app.use(Authen_Autho_Routes);

//Server
const Port = process.env.Authen_AuthoPort || 3100;
app.listen(Port, () => {
  console.log(`Authen & Autho Server Connected TO Port ${Port}`);
});
