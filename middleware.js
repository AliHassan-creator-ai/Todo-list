module.exports.isloggedIn = (req, res ,next) =>{   
    if(!req.isAuthenticated()){
       req.flash("error" , "You must login First!");
       return res.redirect("/login");
    }
      return next()
   };

