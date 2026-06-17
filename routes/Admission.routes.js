import express from "express";
const router = express.Router();

import { AdmissionValidator } from "../validation/AdmissionValidation.js";

import { checkLogin } from "../middleware/AdmissionCheckLogin.js";
import { uploadFile } from "../middleware/AdmissionFile.js";

import {
  registerPage,
  loginPage,
  register,
  login,
  logout,
  homePage,
  coursePage,
  profilePage,
  applyFormPage,
  applyForm,
  listPage,
  editPage,
  update,
  deleet,
} from "../controller/Admission.controller.js";

//routes
router.get("/register-page", registerPage);
router.get("/login-page", loginPage);
router.post("/register", register);
router.post("/login", login);
router.get("/logout", logout);
router.get("/home-page", checkLogin, homePage);
router.get("/course-page", checkLogin, coursePage);
router.get("/profile-page", checkLogin, profilePage);
router.get("/apply-form-page", checkLogin, applyFormPage);
router.post(
  "/apply-form",
  uploadFile.single("ProfilePic"),
  checkLogin,
  AdmissionValidator,
  applyForm,
);
router.get("/list-page", checkLogin, listPage);
router.get("/edit-page/:id", editPage);
router.post("/update/:id", uploadFile.single("ProfilePic"), update);
router.get("/deleet/:id", deleet);

//Export
export const AdmissionRoutes = router;
