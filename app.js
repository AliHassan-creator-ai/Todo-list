 const express = require("express");
 const app = express();
 const mongoose = require("mongoose");
 const path = require("path");
 const session = require("express-session");
 const passport = require("passport");
 const LocalStrategy = require("passport-local");
 const User = require("./model/user.js");
const cookieParser = require("cookie-parser");
const engine = require("ejs-mate");
const userRoutes = require("./routes/userroute.js");
const flash = require("connect-flash");
const taskroutes = require("./routes/taskroute.js");

 main().then( () => {
    console.log("connected");
 }) 
 .catch((err) => {
    throw err;
 });

 async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/loginData");
 };
 app.use(express.urlencoded({ extended: true }));
 app.set("view engine","ejs");
 app.engine("ejs",engine);
 app.set("views" , path.join( __dirname , "views"));
 app.use(express.static(path.join(__dirname, "public")));
 app.use(cookieParser());

 const sessionOption = {
    secret : "mysecrectcode",
    resave : false,
    saveUninitialized : true,
    cookie : {
    expires : Date.now() + 7*24*60*60*1000,
    maxAge : 7*24*60*60*1000,
    httpOnly : true
    }
}

 app.use(session(sessionOption));
 app.use(passport.initialize());
 app.use(passport.session());
 passport.use(new LocalStrategy(User.authenticate())); //  authenticate method
 passport.serializeUser(User.serializeUser()); // Serialize user to store in session
 passport.deserializeUser(User.deserializeUser()); // Deserialize user from session
 app.use(flash());


app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.id = req.user;
  console.log(req.user)
  next();
});

app.use("/", userRoutes);
app.use("/tasks", taskroutes);

app.use((err, req, res, next) => {
  const { message = "Something went wrong!" } = err;
  console.error(err); // log it in server console
  res.send(`<script>alert("${message}"); window.location='/';</script>`);
});
 app.listen(8080, () =>{
    console.log("Server is Listening");
 });
