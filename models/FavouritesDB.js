"use strict"

var db = require("../db-connections")
class FavouritesDB {
    getAllFavourites(userInfoID, callback) {
        var sql = "SELECT restaurant_id FROM restaurant_review.favourites WHERE user_id = ?"
        db.query(sql, userInfoID, callback)
    }
    addFavourite(user_favourite, callback) {
        var sql = "INSERT INTO favourites (user_id, restaurant_id) VALUES (?, ?)"
        db.query(sql, [user_favourite.get_user_id(), user_favourite.get_restaurant_id()], callback)
    }
    deleteFavourite(favouriteID, callback) {
        var sql = "DELETE from favourites WHERE _id = ?"
        return db.query(sql, [favouriteID], callback)
    }
}

module.exports = FavouritesDB