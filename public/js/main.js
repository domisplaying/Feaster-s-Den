//restaurants
var restaurant_url = "/restaurants"
var restaurant_array = []
var restaurantCount = 0

//reviews
var restaurantSelected = ''
var review_url = "/reviews"
var review_array = []
var selectedReview = 0
var selectedReviewArray = 0

//user profile
var userInformation = []
var picture

//sorting
var cuisine_array = []
var type_of_restaurant_array = []

//on load multiple functions
window.onload = function() {
    navbarRight();
    getRestaurantData();
}