"use strict";

class Favourite {
    constructor(id, user_id, restaurant_id) {
        this.id = id;
        this.user_id = user_id;
        this.restaurant_id = restaurant_id;
    }
    get_id() {
        return this.id;
    }
    get_user_id() {
        return this.user_id;
    }
    get_restaurant_id() {
        return this.restaurant_id;
    }
    set_id(id) {
        this.id = id;
    }
    set_user_id(user_id) {
        this.user_id = user_id;
    }
    set_restaurant_id(restaurant_id) {
        this.restaurant_id = restaurant_id;
    }
}

module.exports = Favourite;