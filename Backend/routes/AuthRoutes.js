/* eslint-disable no-undef */
const express = require("express");

const router = express.Router();

const {
  UserSignUp,
  UserSignIn,
  getMe,
  UserLogout,
} = require("../controller/AuthController");
router.post("/signup", UserSignUp);
router.post("/signin", UserSignIn);
router.get("/me", getMe);
router.post("/logout", UserLogout);

module.exports = router;
