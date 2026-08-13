const express = require("express");
const router = express.Router({ mergeParams: true });
const passport = require("passport");
const User = require("../model/user.js");
const jwt = require("jsonwebtoken");
const flash = require("connect-flash");
const Task = require("../model/task.js");
const session = require("express-session");
const task = require("../model/task.js");
const { index, showlogin, userlogin, showsignup, signupuser, forgotpassword, verifyuser, updatepassword, logout, Loginuser } = require("../contoller/usercontroller.js");

router.get("/", index );

 router.get("/login", showlogin);

//  //login route
  router.post("/login",Loginuser);

// logout route;
router.get("/logout", logout);
  
//signup route

router.get("/signup", showsignup );

 router.post("/signup", signupuser);

router.get("/forgot-password", forgotpassword);

//email varity route

router.post("/varifyuser", verifyuser);

//password update route

router.post("/updatepassword", updatepassword);

module.exports = router;
