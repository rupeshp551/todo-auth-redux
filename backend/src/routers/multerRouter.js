import express from "express";
import upload from "../controllers/multerController.js";
import addPicture from "../controllers/addPicture.js";

const multerRouter = express.Router();

multerRouter.post("/upload", upload.single("picture"), addPicture);

export default multerRouter;