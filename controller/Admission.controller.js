import AdmissionAuth from "../models/AdmissionAuth-model.js";
import Admission from "../models/Admission-ApplyForm-model.js";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { validationResult } from "express-validator";

//Function

export const registerPage = (req, res) => {
  res.render("Admission/register-page");
};

export const loginPage = (req, res) => {
  res.render("Admission/login-page", { error: 0 });
};

//Register
export const register = async (req, res) => {
  const { name, userEmail, userPassword } = req.body;

  //hashPassword
  const hashPassword = await bcrypt.hash(userPassword, 10);
  await AdmissionAuth.create({
    name,
    userEmail,
    userPassword: hashPassword,
  });

  res.redirect("/login-page");
};

//Login
export const login = async (req, res) => {
  const { userEmail, userPassword } = req.body;

  const isUser = await AdmissionAuth.findOne({ userEmail });
  if (!isUser)
    return res.render("Admission/login-page", {
      error: "User Not Found",
    });

  const isMatch = await bcrypt.compare(userPassword, isUser.userPassword);
  if (!isMatch)
    return res.render("Admission/login-page", {
      error: "Password Not Match",
    });

  const token = jwt.sign(
    {
      userId: isUser._id,
      UserEmailId: isUser.userEmail,
    },
    process.env.JwtSecret,
    { expiresIn: "1h" },
  );

  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000,
  });

  res.redirect("/home-page");
};

//Logout
export const logout = (req, res) => {
  res.clearCookie("token");

  res.redirect("/login-page");
};

//Crud Operation
export const homePage = (req, res) => {
  res.render("Admission/home-page");
};

export const coursePage = (req, res) => {
  res.render("Admission/course-page");
};

export const profilePage = (req, res) => {
  res.render("Admission/profile-page");
};

export const applyFormPage = (req, res) => {
  res.render("Admission/apply-form-page", {
    valiError: {},
    oldData: {},
  });
};

export const applyForm = async (req, res) => {
  const vali = validationResult(req);
  //Validation
  if (!vali.isEmpty()) {
    const errorObj = {};

    vali.array().forEach((err) => {
      errorObj[err.path] = err.msg;
    });

    return res.render("Admission/apply-form-page", {
      valiError: errorObj,
      oldData: req.body,
    });
  }

  await Admission.create(req.body);

  res.redirect("/list-page");
};

export const listPage = async (req, res) => {
  //step 1 - Get Page No. & Limi
  const page = parseInt(req.query.page) || 1;
  const limit = 3;

  //step 2 - Calculate
  const skip = (page - 1) * limit;

  //step 3 - Fetch Data
  const list = await Admission.find().skip(skip).limit(limit);

  //step 4 - Total Documents
  const totalDocs = await Admission.countDocuments();

  //step 5 - Total Pages
  const totalPages = Math.ceil(totalDocs / limit);

  //step 6 - Prav & Next Page
  const hasPrevPage = page > 1;
  const hasNextPage = page < totalPages;

  res.render("Admission/list-page", {
    list1: list,
    totalDocs,
    totalPages,
    currentPage: page,
    limit,
    hasPrevPage,
    hasPrevPage,
    prevPage: page - 1,
    nextPage: page + 1,
  });
};

export const editPage = async (req, res) => {
  const edit = await Admission.findById(req.params.id);
  res.render("Admission/edit-page", { edit1: edit });
};

export const update = async (req, res) => {
  await Admission.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/list-page");
};

export const deleet = async (req, res) => {
  const delit = await Admission.findByIdAndDelete(req.params.id);
  res.redirect("/list-page");
};
