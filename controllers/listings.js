const mongoose = require("mongoose");
const Listing = require("../models/listing.js")
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema} = require('../SchemaValidate/listingSchemaValidate.js')
const { reviewSchema } = require('../SchemaValidate/reviewSchemaValidate.js');
const { isLoggedIn, isOwner } = require('../middleware.js');

module.exports.validateListing = (req, res, next) => {
    const result = listingSchema.validate(req.body);
    if(result.error) {
        let errMsg = result.error.details.map((ele) => ele.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
}

module.exports.showAllListings = async (req, res) => {
    const allListings = await Listing.find({});
    res.render('listings/index.ejs', {allListings});
}

module.exports.index = wrapAsync(async (req, res) => {
    let {id} = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        req.flash("error", "Listing you requested does not exist");
        return res.redirect("/listings");
    }
    const listing = await Listing.findById(id).populate({path: "reviews", populate: {path: "author"}}).populate("owner");
    if(!listing) {
        req.flash("error", "Listing you requested does not exist");
        return res.redirect("/listings");
    }
    return res.render('listings/show.ejs', {listing});
});

module.exports.newListing = (req, res) => {
    res.render("listings/new.ejs");
}

module.exports.saveNewListing = wrapAsync(async (req, res, next) => {
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    await newListing.save();
    req.flash("success", "New Listing is Created");
    res.redirect("/listings");
})

module.exports.editNewListing =  wrapAsync (async (req, res) => {
    let {id} = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        req.flash("error", "Listing you requested does not exist");
        return res.redirect("/listings");
    }
    const listing = await Listing.findById(id);
    if(!listing) {
        req.flash("error", "Listing you requested does not exist");
        return res.redirect("/listings");
    }
    res.render("listings/edit.ejs", {listing});
});

module.exports.updateListing =  wrapAsync( async (req, res) => {
    let {id} = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        req.flash("error", "Listing you requested does not exist");
        return res.redirect("/listings");
    }
    await Listing.findByIdAndUpdate(id, {...req.body.listing});
    req.flash("success", "Listing Updated");
    res.redirect(`/listings/${id}`);
});

module.exports.deleteListing =  wrapAsync(async (req, res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted");
    res.redirect(`/listings`);
});