import Authen_Autho from "../models/Authen&Autho-model.js";

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//Set Cookie
export const setCookie = (req, res) => {
  res.cookie("name", "Neyaz");
  res.send("Done");
};

//Read Cookie
export const readCookie = (req, res) => {
  console.log(req.cookies);
  res.send("read page");
};

export const jwtGenrate = (req, res) => {
  const token = jwt.sign(
    {
      email: "neyaz@gmail.com",
    },
    "secret",
    { expiresIn: "1h" },
  );

  res.cookie("token", token);
  res.send("Jwt Send");
};

export const readJwt = (req, res) => {
  const data = jwt.verify(req.cookies.token, "secret");
  res.send(data);
};
