//step 1 create server

//const express=require('express');
import express from "express";
import dotenv from "dotenv";
import databaseconnection from "./utils/database.js";
import cookieParser from "cookie-parser";
import userRoute from "./routes/userRoute.js";
import cors from "cors";

dotenv.config({
  path: ".env",
});

const app = express(); //all the functionalities of the express will be gone inside the app variable

//middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

const corsOptions={
  origin:'http://localhost:3000',
  credentials: true,
}
app.use(cors(corsOptions));

//api
app.use("/api/v1/user", userRoute); //creating an api that redirects to userroute ....POST http://localhost:3000/api/v1/user/register
//Request → /api/v1/user/register → userRoute → Calls register function → Saves user → Sends response

databaseconnection();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
