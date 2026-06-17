import mongoose from "mongoose";

export const Auhen_AuthoDB = () => {
  mongoose.connect(process.env.Authen_AuthoDB).then(() => {
    console.log("Authen & Autho DataBase Coneected");
  });
};
