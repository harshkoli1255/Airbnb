const mongoose = require('mongoose');
const {Schema} = mongoose;
const dbConnect = require('../config/db.js')

dbConnect().then(() => {
    console.log("Connection Successfull")
}).catch((err) => {
    console.log(err);
})
const userSchema = new Schema({
    username : String,
    email: String,
});

const postSchema = new Schema({
    content: String,
    likes: Number,
    user: {
        type: Schema.Types.ObjectId,
        ref : "User",
    }
})

const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post", postSchema);

const addData = async () => {
    let user1 =  new User({
        username : "Rahul Kumar",
        email : "rahul@gamil.com",
    })
    let post1 = new Post({
        content: "Hello, World!",
        likes: 10,
    })
    post1.user = user1;

    await user1.save();
    await post1.save();
}

// addData();

// const getData = async () => {
//     let result = await Post.findOne({}).populate("user", "username");
//     console.log(result);
// }

// getData();
