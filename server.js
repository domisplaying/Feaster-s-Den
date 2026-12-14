var express = require("express");

var db = require('./db-connections');
var restaurantController = require('./controllers/restaurantController');
var reviewController = require('./controllers/reviewController');
var userInfoController = require('./controllers/userInfoController');
var favouriteController = require('./controllers/favouriteController');

var app = express();

app.use(express.static("./public"));
app.use(express.json());

// Restaurants
app.route('/restaurants').get(restaurantController.getAllRestaurants);

// Sorting
app.route('/cuisines/:id').get(restaurantController.getSpecificCuisines);
app.route('/type/:id').get(restaurantController.getSpecificRestaurantType);
app.route('/reviewed/:id').get(reviewController.getReviewedByUser);

// Reviews
app.route('/reviews').get(reviewController.getAllReviews);
app.route('/reviews').post(reviewController.addReview);
app.route('/reviews/:id').put(reviewController.updateReview);
app.route('/reviews/:id').delete(reviewController.deleteReview);

// User info
app.route('/userInfos').post(userInfoController.addUserInfo);
app.route('/userInfos/:id').post(userInfoController.getSpecificUser);
app.route('/userInfos/:id').put(userInfoController.updateUserInfo);
app.route('/userInfos/:id').delete(userInfoController.deleteUserInfo);

// Favourites
app.route('/favourites/:id').get(favouriteController.getAllFavourites);
app.route('/favourites').post(favouriteController.addFavourite);
app.route('/favourites/:id').delete(favouriteController.deleteFavourite);

// Login & password reset
app.route('/login').post(userInfoController.loginUser);
app.route('/check').post(userInfoController.checkForgetCredentials);
app.route('/email').post(userInfoController.sendEmail);
app.route('/reset/:id').put(userInfoController.resetPassword);

const PORT = process.env.PORT || 8080;

db.ready().then(() => {
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Feaster's Den running @ http://0.0.0.0:${PORT}`);
    });
}).catch((err) => {
    console.error("Failed to initialize database:", err);
    process.exit(1);
});
