import express from "express";
import { login, logout, registerUser } from "../controllers/userController.js";
import verifyToken from "../middlewares/verifyToken.js";
import { userValidationSchema, validateUser } from "../validators/userValidation.js";
import hasToken from "../middlewares/hasToken.js";

const userRouter = express.Router();

userRouter.post("/register", validateUser(userValidationSchema), registerUser);
userRouter.get("/verify", verifyToken);
userRouter.post("/login", login);
userRouter.delete("/logout", hasToken, logout);


export default userRouter;