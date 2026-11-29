const express = require('express');
const router = express.Router({mergeParams: true});
const Review = require('../models/review');
const ExpressError = require("../utils/ExpressError.js");
const Listing = require('../models/listing');
const wrapAsync = require("../utils/wrapAsync.js")
const { reviewSchema } = require('../SchemaValidate/reviewSchemaValidate.js');
const { isLoggedIn, isReviewAuthor } = require('../middleware.js');
const { createNewReview, deleteReview } = require('../controllers/reviews.js');

const validateReview = (req, res, next) => {
    const result = reviewSchema.validate(req.body);
    if(result.error) {
        let errMsg = result.error.details.map((ele) => ele.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
}

// Review Create Route
router.post("/", isLoggedIn, validateReview, createNewReview);

// Review Delete Route
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, deleteReview);

module.exports = router;