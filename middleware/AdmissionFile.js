import multer from "multer";

const store = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

//File validation/filter
const fileVali = (req, file, cb) => {
  if (file.memetype.startsWith("image/jpg")) {
    cb(null, true);
  } else {
    cb(new Error("Only images are allowed"), false);
  }
};

export const uploadFile = multer({
  storage: store,
  limits: {
    fileSize: 1024 * 1024 * 50,
  },
  fileVali1: fileVali,
});
