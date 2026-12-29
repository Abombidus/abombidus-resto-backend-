import express from "express";
import multer from "multer";

import { newFood, show } from "@/controller/foodController.js";

const foodRouter = express.Router();

// GET
foodRouter.get("/show", show);

// Image storage Engine
const storeImage = multer.diskStorage({
  destination: "upload",
  filename: (req, file, callback) => {
    return callback(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storeImage,
});
// POST
foodRouter.post("/new", upload.single("image"), newFood);

export default foodRouter;
