import mongoose from "mongoose";

//Schema
const AdmissionApplySchema = mongoose.Schema({
  selectCourse: String,
  ProfilePic: String,
  studentName: String,
  studentEmail: String,
  studentPhone: String,
  studentDob: String,
  schoolName: String,
  marksPercentage: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  UpdatedAt: {
    type: Date,
    default: Date.now,
  },
});

//model

export const Admission = mongoose.model("admission", AdmissionApplySchema);

export default Admission;
