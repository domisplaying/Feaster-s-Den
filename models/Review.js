"use strict";

class Review {
    constructor(id, restaurant_id, user_id, review, date_posted, rating) {
        this.id = id;
        this.restaurant_id = restaurant_id;
        this.user_id = user_id;
        this.review = review;
        this.date_posted = date_posted;
        this.rating = rating;
    }
    get_Id() {
        return this.id;
    }
    get_restaurant_id() {
        return this.restaurant_id;
    }
    get_restaurant_name() {
        return this.restaurant_name;
    }
    get_user_id() {
        return this.user_id;
    }
    get_review() {
        return this.review;
    }
    get_date_posted() {
        return this.date_posted;
    }
    get_rating() {
        return this.rating;
    }
    set_restaurant_id(restaurant_id) {
        this.restaurant_id = restaurant_id;
    }
    set_restaurant_name(restaurant_name) {
        this.restaurant_name = restaurant_name;
    }
    set_date_posted(date_posted) {
        this.date_posted = date_posted;
    }
    set_rating(rating) {
        this.rating = rating;
    }
}

module.exports = Review;