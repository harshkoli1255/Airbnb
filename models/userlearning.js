const mongoose = require('mongoose');
const {Schema} = mongoose;
const dbConnect = require('../config/db.js')

dbConnect().then(() => {
    console.log("Connection Successfull")
}).catch((err) => {
    console.log(err);
})

const userSchema = new Schema({
    username: {
        type: String,
    },
    addresses: [
        {
            location: String,
            city: String,
        }
    ]
})

const User = mongoose.model("User", userSchema);
const addUsers = async () => {
    let user1 = new User({
        username : "sharlockhomes",
        addresses: [
            {
                location: "221B Baker Street",
                city: "London",
            },
        ]
    })

    user1.addresses.push(
        {
            location: "P32 wallStreet",
            city: "London"
        }
    );
    let result = await user1.save();
    console.log(result);
}

addUsers();