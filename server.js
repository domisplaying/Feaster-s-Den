var express = require("express");

var restaurantController = require('./controllers/restaurantController');
var reviewController = require('./controllers/reviewController');
var userInfoController = require('./controllers/userInfoController');
var favouriteController = require('./controllers/favouriteController');

var app = express();

app.use(express.static("./public"));
app.use(express.json());

//restaurats
app.route('/restaurants').get(restaurantController.getAllRestaurants); 

//sorting
app.route('/cuisines/:id').get(restaurantController.getSpecificCuisines); 
app.route('/type/:id').get(restaurantController.getSpecificRestaurantType ); 
app.route('/reviewed/:id').get(reviewController.getReviewedByUser); //Not used

//reviews
app.route('/reviews').get(reviewController.getAllReviews); 
app.route('/reviews').post(reviewController.addReview); 
app.route('/reviews/:id').put(reviewController.updateReview); 
app.route('/reviews/:id').delete(reviewController.deleteReview); 

//userInfo
app.route('/userInfos').post(userInfoController.addUserInfo); 
app.route('/userInfos/:id').post(userInfoController.getSpecificUser);
app.route('/userInfos/:id').put(userInfoController.updateUserInfo); 
app.route('/userInfos/:id').delete(userInfoController.deleteUserInfo); 

//favourites (These were not used)
app.route('/favourites/:id').get(favouriteController.getAllFavourites);
app.route('/favourites').post(favouriteController.addFavourite);
app.route('/favourites/:id').delete(favouriteController.deleteFavourite);

//login
app.route('/login').post(userInfoController.loginUser);

//email
app.route('/check').post(userInfoController.checkForgetCredentials)
app.route('/email').post(userInfoController.sendEmail);
app.route('/reset/:id').put(userInfoController.resetPassword);

app.listen(8080, "127.0.0.1");
console.log("web server running @ http://127.0.0.1:8080"); 
//npm start 