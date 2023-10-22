"use strict";

var db = require('../db-connections');
class RestaurantsDB {
    getAllRestaurants(callback) {
        var sql = "SELECT * from restaurant_review.restaurant";
        db.query(sql, callback);
    }
    getSpecificCuisines(cuisineID, callback) {
        var sql = "SELECT * FROM restaurant_review.restaurant WHERE cuisines = ?";
        db.query(sql, cuisineID, callback)
    }
    getSpecificRestaurantType(restaurantTypeID, callback) {
        var sql = "SELECT * FROM restaurant_review.restaurant WHERE type_of_restaurant = ?";
        db.query(sql, restaurantTypeID, callback)
    }
}

module.exports = RestaurantsDB;