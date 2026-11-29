const express = require('express');
const app = express();
const path = require('path');
require('dotenv').config();
const dbConnect = require('./config/db');
const methodOverride = require("method-override");
const ExpressError = require("./utils/ExpressError.js");
const ejsMate = require('ejs-mate');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const flash = require('connect-flash');
const listingsRouter = require('./routes/listing.js');
const reviewsRouter = require('./routes/review.js');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js');
const userRouter = require('./routes/user.js');
const wrapAsync = require('./utils/wrapAsync.js');

dbConnect().then(() =>
    console.log("DB Connected Successully")
).catch((err) =>
    console.log(err)
);

const sessionOptions = {
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
}

const port = process.env.PORT || 8000;

app.use(express.static(path.join(__dirname, "src")))
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(cookieParser("secretcode"));
app.use(session(sessionOptions));

app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

app.get("/", (req, res) => {
    res.redirect("/listings")
})

// app.get('/demouser', wrapAsync( async (req, res) => {
//     let fakeUser = new User({
//         email: 'harsh@gmail.com',
//         username: 'harsh',
//     });
//     let registerUser = await User.register(fakeUser, "helloworld");
//     res.send(registerUser);
// }))

app.use("/listings", listingsRouter);
app.use('/listings/:id/reviews', reviewsRouter);
app.use('/', userRouter);

app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

app.use((err, req, res, next) => {
    const { status = 500, message = "Something went wrong" } = err;
    res.status(status).render("error.ejs", { err });
})

app.listen(port, () => {
    console.log(`http://localhost:${port}`);
})