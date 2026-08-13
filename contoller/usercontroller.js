const express = require("express");
const passport = require("passport");
const User = require("../model/user.js");
const jwt = require("jsonwebtoken");
const flash = require("connect-flash");
const session = require("express-session");
const task = require("../model/task.js");


module.exports.index = async(req,res) =>{ 
   let tasks =  await task.find();
    res.render("index", {tasks});
 };

 module.exports.showlogin =  (req,res) =>{
    res.render("./login");
 }

 module.exports.Loginuser = passport.authenticate("local", {
    failureRedirect: "/login",  
     failureFlash: true,      
  }),
  (req, res) => {
    req.flash("success", "Welcome to SPS!");
    res.redirect("/");
  }

  module.exports.logout = (req,res,next) =>{
    req.logOut((err) => {
      if(err){
        return next(err);
      }
      req.flash("success" , "You logout successfully");
      res.redirect("/");
    });
  };


  module.exports.showsignup = (req,res) =>{ 
    res.render("./signup");
 };

 module.exports.signupuser = async(req, res ,next) =>{
    try {
       let {username, email, password} =  req.body;
       const newUser = new User({email, username});
       const registeredUser = await User.register(newUser, password);
     req.logIn(registeredUser , (err) =>{
      if(err){
        return next(err);
      }
      req.flash("success", "Account created!.");
     res.redirect("/");
     })
     
    } catch (err) {
     req.flash("error", "either username or email is already in use!");
     res.redirect("/signup");}
     };

  module.exports.forgotpassword = (req, res) => {
  res.render("./forgot"); 
   };

   module.exports.verifyuser = async (req, res ,next) => {
     try {
       const { email } = req.body;
       const user = await User.findOne({ email });
       if (!user) {
        return req.flash("error", "User not find!");
       }
       const token = jwt.sign(
         { id: user._id },
         "mysecretkey123",
         { expiresIn: "1h" }
       );
       console.log("Generated token:", token);
       res.render("password", { token });
     } catch (err) {
       console.error(err);
     req.flash("error", "Something went wrong! Please try again.");
     res.redirect("/forgot-password");}
   };

   module.exports.updatepassword = async (req, res , next) => {
  try {
    const { newPassword, confirmPassword, token } = req.body;
    if (!token) {
  req.flash("error", "Token missing!");
  res.redirect("/login");
    }
    // Verify the token
    const payload = jwt.verify(token, "mysecretkey123"); 
    if (newPassword !== confirmPassword) {
       req.flash("error", " Password don't match!");
    }
    const user = await User.findById(payload.id);
    if (!user) {
  req.flash("error", "User not find!");
    }
    await user.setPassword(newPassword);
    await user.save();
  req.flash("success", "Password updated successfully! Please log in.");
  res.redirect("/");
  } catch (err) {
    console.error("JWT error:", err);
    if (err.name === "TokenExpiredError") {
  req.flash("error", "Token expired!");
    }
  req.flash("error", "Invalid Token!");
  }
};