"use strict";

const FavouritesDB = require('../models/FavouritesDB');
const Favourite = require('../models/Favourite');

var favouritesDB = new FavouritesDB();

//this function was not used as there was no time
function getAllFavourites(request, respond) {
    var userInfoID = request.params.id;
    favouritesDB.getAllFavourites(userInfoID, function (error, result) {
        if (error) {
            respond.json(error);
        }
        else {
            respond.json(result);
        }
    })
}
//this function was not used as there was no time
function addFavourite(request, respond) {
    var favourite = new Favourite(null, request.body.user_id, request.body.restaurant_id);
    favouritesDB.addFavourite(favourite, function (error, result) {
        if (error) {
            respond.json(error);
        }
        else {
            respond.json(result);
        }
    })
}
//this function was not used as there was no time
function deleteFavourite(request, respond) {
    var favouriteID = request.params.id;
    favouritesDB.deleteFavourite(favouriteID, function (error, result) {
        if (error) {
            respond.json(error);
        }
        else {
            respond.json(result);
        }
    })
}
module.exports = {getAllFavourites, addFavourite, deleteFavourite};