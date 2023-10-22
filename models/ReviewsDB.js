"use strict";

var db = require('../db-connections');
class ReviewsDB {
    getAllReviews(callback) {
        //I combined the tables together to get the profile picture so that when I diplay the review, I can also display the profile picture
        var sql = "SELECT review._id, review.user_id, restaurant_id, profile_picture, review, date_posted, rating FROM review JOIN user_info ON review.user_id = user_info.user_id";
        db.query(sql, callback)
    }
    addReview(review, callback) {
        var sql = "INSERT INTO restaurant_review.review (restaurant_id, user_id, review, date_posted, rating) VALUES (?, ?, ?, ?, ?)";
        db.query(sql, [review.get_restaurant_id(), review.get_user_id(), review.get_review(),
        review.get_date_posted(), review.get_rating()], callback);
    }
    updateReview(review, callback) {
        var sql = "UPDATE review SET review = ?, date_posted = ?, rating = ? WHERE _id = ?";
        return db.query(sql, [review.get_review(),
            review.get_date_posted(), review.get_rating(), review.get_Id()], callback)
    }
    deleteReview(reviewID, callback) {
        var sql = "DELETE from review WHERE _id = ?";
        return db.query(sql, [reviewID], callback);
    }
    //this was no used. Suppose to be used when sorting but no time
    getReviewedbyUser(userInfoID, callback) {
        var sql = "SELECT restaurant_id FROM restaurant_review.review WHERE user_id = ?";
        return db.query(sql, userInfoID, callback);
    }
}

module.exports = ReviewsDB