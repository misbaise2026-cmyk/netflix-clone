import express from 'express';
import { Login, Logout, register } from '../controllers/user.js';

const router=express.Router();
router.post("/register", register);
//router.route("/register").post(register);
//   "/register" → The route where users send their registration data.like fullname email passsword
//   .post(register) → Calls the register function (from user.js) when a POST request is made.
//create the useer and  save the data in mongodb

router.route("/login").post(Login);
router.route("/logout").get(Logout);

export default router;