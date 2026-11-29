const User = require("../models/User");
const wrapAsync = require("../utils/wrapAsync");


module.exports.renderSignUpPage = (req, res) => {
    res.render("users/signup.ejs");
}

module.exports.renderSignInPage = (req, res) => {
    res.render("users/signin.ejs");
}

module.exports.signUpUser = wrapAsync(async (req, res) => {
    const { email, username, password } = req.body;
    const user1 = new User({
        email,
        username,
    });
    try {
        const registeredUser = await User.register(user1, password);
        req.login(registeredUser, (err) => {
            if(err) {
                return next(err);       
            }
            req.flash("success", "User was registered Successfully");
            res.redirect("/listings");
        })
    } catch (err) {
        req.flash("error", err.message);
        res.redirect("/signin");
    }
})

module.exports.signInUser = wrapAsync(async (req, res) => {
    req.flash("success", "Welcome back to Wanderlust! You are logged in!");
    const redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
});

module.exports.logOutUser = (req, res) => {
    req.logout((err) => {
        if(err) {
            return next(err);
        }
        req.flash("success", "You are logged out");
        res.redirect("/listings");
    })
}