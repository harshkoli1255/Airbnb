const mongoose = require('mongoose');
const Listing = require('../models/listing.js')
const initData = require('./data.js')
const dbConnect = require('../config/db.js');

dbConnect().then(() =>
    console.log("DB Connected Successully")
).catch((err) =>
    console.log(err)
);

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({ ...obj, owner: "6a725741e6757ed5aff76995" }));
    await Listing.insertMany(initData.data);
    console.log(`Data inserted Successfully`);
}

initDB();