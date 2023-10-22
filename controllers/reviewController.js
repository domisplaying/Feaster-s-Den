"use strict";

const ReviewsDB = require('../models/ReviewsDB');
const Review = require('../models/Review');

var reviewsDB = new ReviewsDB();

function getAllReviews(request, respond) {
    reviewsDB.getAllReviews(function (error, result) {
        if (error) {
            respond.json(error);
        }
        else {
            respond.json(result);
        }
    });
}
function addReview(request, respond) {
    var now = new Date();
    var review = new Review(null, request.body.restaurant_id, request.body.user_id,
        request.body.review, now.toString(), request.body.rating);
    reviewsDB.addReview(review, function (error, result) {
        if (error) {
            respond.json(error);
        }
        else {
            respond.json(result);
        }
    })
}
function updateReview(request, respond) {
    var now = new Date();
    var review = new Review(parseInt(request.params.id), request.body.restaurant_id, 
        request.body.user_id, request.body.review, now.toString(), request.body.rating);
    reviewsDB.updateReview(review, function(error, result) {
        if (error) {
            respond.json(error);
        }
        else {
            respond.json(result);
        }
    })
}
function deleteReview(request, respond) {
    var reviewID = request.params.id;
    reviewsDB.deleteReview(reviewID, function(error, result) {
        if (error) {
            respond.json(error);
        }
        else {
            respond.json(result);
        }
    })
}
//This is was not used
function getReviewedByUser(request, respond) {
    var userInfoID = request.params.id;
    reviewsDB.getReviewedbyUser(userInfoID, function(error, result) {
        if (error) {
            respond.json(error);
        }
        else {
            respond.json(result)
        }
    })
}

module.exports = { getAllReviews, addReview, updateReview, deleteReview, getReviewedByUser};