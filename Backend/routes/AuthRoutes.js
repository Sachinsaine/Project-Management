/* eslint-disable no-undef */
const express = require("express");

const router = express.Router();

const { UserSignUp, UserSignIn } = require("../controller/AuthController");
router.post("/signup", UserSignUp);
router.post("/signin", UserSignIn);

module.exports = router;
