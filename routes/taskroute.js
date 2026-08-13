const express = require("express");
const router = express.Router({ mergeParams: true });
const Task = require("../model/task.js");   
const flash = require("connect-flash");
const { route } = require("./userroute.js");
const { isloggedIn  } = require("../middleware.js");

router.get("/", isloggedIn ,async (req, res) => {
  res.render("task");
});

router.post("/addtask", async(req, res ,next) =>{   
 const { title, deadline, description } = req.body;
 console.log(req.body);
let newTask = new Task({title , deadline , description });
newTask.owner = req.user._id;
await newTask.save();
console.log(newTask);
req.flash("success" , "Task added successfully");
res.redirect("/");
}   );   

// delete route

router.delete("/delete" , async(req,res,next) =>{{
  let  title =  Task.title;
  await Task.findOneAndDelete({title});
   req.flash("success" , "Task Deleted Successfully");
  res.redirect("/");
  
}})


module.exports = router;