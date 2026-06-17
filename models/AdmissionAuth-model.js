import mongoose from "mongoose";

//Schema
const AdmissinAuthSchema = mongoose.Schema({
  name: String,
  userEmail: String,
  userPassword: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

//Model
export const AdmissionAuth = mongoose.model(
  "admission-auth",
  AdmissinAuthSchema,
);

export default AdmissionAuth;
