import express from "express";
import "dotenv/config";
import dbConnect from "./src/config/dbConnect.js";
import userRouter from "./src/routers/userRouter.js";
import todoRouter from "./src/routers/todoRouter.js";
import multerRouter from "./src/routers/multerRouter.js";
import cors from "cors";

const app = express();

const port = process.env.PORT || 8002;

app.use(cors());
app.use(express.json());
app.use("/upload", express.static("upload"));
app.use("/user", userRouter);
app.use("/todo", todoRouter);
app.use("/picture", multerRouter);

dbConnect();

app.listen(port, () => {
    console.log(`Server running at port ${port}`);
})