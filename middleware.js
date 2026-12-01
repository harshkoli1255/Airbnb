const Listing = require('./models/listing.js');
const Review = require('./models/review.js');

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "Please login before creating a new Listing");
        return res.redirect("/signin");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner = async (req, res, next) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing || !listing.owner || (res.locals.currUser._id && String(res.locals.currUser._id) != String(listing.owner._id))) {
        req.flash("error", "You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.isReviewAuthor = async (req, res, next) => {
    let {id, reviewId} = req.params;
    const review = await Review.findById(reviewId);
    if(!review || !review.author || !review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "Your are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
}