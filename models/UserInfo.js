"use strict";

class UserInfo {
    constructor(user_id, password, first_name, last_name, mobile_number, gender, email_address, profile_picture, address) {
        this.user_id = user_id;
        this.password = password;
        this.first_name = first_name;
        this.last_name = last_name;
        this.mobile_number = mobile_number;
        this.gender = gender;
        this.email_address = email_address;
        this.profile_picture = profile_picture
        this.address = address
    }
    get_user_id() {
        return this.user_id;
    }
    get_password() {
        return this.password;
    }
    get_first_name() {
        return this.first_name;
    }
    get_last_name() {
        return this.last_name;
    }
    get_mobile_number() {
        return this.mobile_number;
    }
    get_gender() {
        return this.gender;
    }
    get_email_address() {
        return this.email_address;
    }
    get_profile_picture() {
        return this.profile_picture;
    }
    get_address() {
        return this.address;
    }
    set_user_id(user_id) {
        this.user_id = user_id;
    }
    set_password(password) {
        this.password = password;
    }
    set_first_name(first_name) {
        this.first_name = first_name;
    }
    set_last_name(last_name) {
        this.last_name = last_name;
    }
    set_mobile_number(mobile_number) {
        this.mobile_number = mobile_number;
    }
    set_gender(gender) {
        this.gender = gender;
    }
    set_email_address(email_address) {
        this.email_address = email_address;
    }
    set_profile_picture(profile_picture) {
        this.profile_picture = profile_picture;
    }
    set_address(address) {
        this.address = address;
    }
}

module.exports = UserInfo;