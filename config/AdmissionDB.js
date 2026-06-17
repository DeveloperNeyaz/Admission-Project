import mongoose from "mongoose";

export const AdmissionDBConnect = () => {
  mongoose.connect(process.env.AdmissionDB).then(() => {
    console.log("Admission DB connected");
  });
};
