/* eslint-disable no-undef */
const express = require("express");

const router = express.Router();

const {
  UserSignUp,
  UserSignIn,
  getMe,
} = require("../controller/AuthController");
router.post("/signup", UserSignUp);
router.post("/signin", UserSignIn);
router.get("/me", getMe);

module.exports = router;
