const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {validateUserSignUp, validateUserSignIn} = require('../SchemaValidate/userSchemaValidation.js');
const ExpressError = require("../utils/ExpressError.js");
const { saveRedirectUrl } = require("../middleware.js");
const { renderSignUpPage, renderSignInPage, signUpUser, signInUser, logOutUser } = require("../controllers/userController.js");

const validateSignUp = (req, res, next) => {
    const result = validateUserSignUp.validate(req.body);
    if(result.error) {
        const errMsg = result.error.details.map((ele) => ele.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
}

const validateSignIn = (req, res, next) => {
    const result = validateUserSignIn.validate(req.body);
    if(result.error) {
        const errMsg = result.error.details.map((ele) => ele.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
}

router.route("/signup")
    .get(renderSignUpPage)
    .post(validateSignUp, signUpUser)

router.route("/signin")
    .get(renderSignInPage)
    .post(saveRedirectUrl, validateSignIn, passport.authenticate("local", {failureRedirect: "/signin", failureFlash: true} ), signInUser)

router.get("/logout", logOutUser)

module.exports = router;