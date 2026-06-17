import express from "express";
const router = express.Router();

import {
  setCookie,
  readCookie,
  jwtGenrate,
  readJwt,
} from "../controller/Authen&Autho.controller.js";

//routes
router.get("/set-cookie", setCookie);
router.get("/read-cooke", readCookie);
router.get("/jwt", jwtGenrate);
router.get("/read-jwt", readJwt);

//Export
export const Authen_Autho_Routes = router;
