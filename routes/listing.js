const express = require('express');
const router = express.Router();
const { isLoggedIn, isOwner } = require('../middleware.js');
const { index, newListing, saveNewListing, editNewListing, updateListing, deleteListing, showAllListings, validateListing } = require('../controllers/listings.js');


router.route("/")
    .get(showAllListings)
    .post(isLoggedIn, validateListing, saveNewListing) // Save new listing


// new listings
router.get('/new', isLoggedIn, newListing);

router.route("/:id")
    .get(index) // Show Route
    .put(isLoggedIn, isOwner, validateListing, updateListing) // update route
    .delete(isLoggedIn, isOwner, deleteListing) // Listing delete route


// Edit Route
router.get('/:id/edit', isLoggedIn, isOwner, editNewListing);


module.exports = router;
