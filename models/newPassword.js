"use strict";

class newPassword{
    constructor(password, user_id) {
        this.password = password
        this.user_id = user_id
    }
    get_password() {
        return this.password
    }
    get_user_id() {
        return this.user_id
    }
    set_password(password) {
        this.password = password;
    }
    set_user_id(user_id) {
        this.user_id = user_id;
    }
}
module.exports = newPassword