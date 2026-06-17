import { body } from "express-validator";

export const AdmissionValidator = [
  body("selectCourse").notEmpty().withMessage("Select Any Course, Required"),

  body("studentName")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .bail()
    .isLength({ min: 3, max: 15 })
    .withMessage("Name length maximum between 3-15")
    .bail()
    .matches(/^[A-Za-z\s]+$/)
    .withMessage("Name should be in letters"),

  body("studentEmail")
    .notEmpty()
    .withMessage("Email is required, can not be empty")
    .bail()
    .isEmail()
    .withMessage("Inavlid email")
    .toLowerCase(),

  body("studentPhone")
    .trim()
    .notEmpty()
    .withMessage("Phone No. is required")
    .bail()
    .isNumeric()
    .withMessage("Only number allowed"),

  body("studentDob").notEmpty().withMessage("Dob is required"),

  body("schoolName").notEmpty().withMessage("School Name is required"),

  body("marksPercentage").notEmpty().withMessage("Marks is required"),
];
