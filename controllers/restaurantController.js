"use strict";
const RestaurantsDB = require("../models/RestaurantsDB");

var restaurantsDB = new RestaurantsDB();

function getAllRestaurants(request, respond) {
    restaurantsDB.getAllRestaurants(function (error, result) {
        if (error) {
            respond.json(error);
        }
        else {
            respond.json(result);
        }
    })
}
//for sorting called in the sorting.html
function getSpecificCuisines(request, respond) {
    var cuisinesID = request.params.id;
    restaurantsDB.getSpecificCuisines(cuisinesID, function(error, result) {
        if (error) {
            respond.json(error);
        }
        else {
            respond.json(result);
        }
    })
}
//for sorting called in the sorting.html
function getSpecificRestaurantType(request, respond) {
    var restaurantTypeID = request.params.id;
    restaurantsDB.getSpecificRestaurantType(restaurantTypeID, function(error, result) {
        if (error) {
            respond.json(error)
        }
        else {
            respond.json(result)
        }
    })
}

module.exports = { getAllRestaurants, getSpecificCuisines, getSpecificRestaurantType };