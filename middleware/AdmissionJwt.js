import jwt from "jsonwebtoken";
import AdmissionAuth from "../models/AdmissionAuth-model.js";

//
export const AdmissionJwt = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.render("Admission/login", {
        error: "Id and Password is invalid",
      });
    }

    const token = authHeader.split(" ")[1];
    const decode = jwt.verify(token, process.env.JwtSecret);

    req.user = decode;
    next();
  } catch (err) {
    console.error(err);
  }
};
