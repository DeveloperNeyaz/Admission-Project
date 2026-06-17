import mongoose from "mongoose";

//Schema
const Authen_AuthoSchema = mongoose.Schema({
  userName: String,
  userEmail: String,
  userPassword: String,
});

//Export
export const Authen_Autho = mongoose.model("authen-autho", Authen_AuthoSchema);
export default Authen_Autho;
