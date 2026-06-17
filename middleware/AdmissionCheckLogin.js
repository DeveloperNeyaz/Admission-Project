import cookieParser from "cookie-parser";

export const checkLogin = (req, res, next) => {
  if (req.cookies.token) {
    next();
  } else {
    res.redirect("/login-page");
  }
};
