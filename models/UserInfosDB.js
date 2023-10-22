"use strict";

var db = require("../db-connections");
class UserInfosDB {
  addUserInfo(user_info, callback) {
    var sql =
      "INSERT INTO user_info (user_id, password, first_name, last_name, mobile_number, gender, email_address, profile_picture, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
    db.query(
      sql,
      [
        user_info.get_user_id(),
        user_info.get_password(),
        user_info.get_first_name(),
        user_info.get_last_name(),
        user_info.get_mobile_number(),
        user_info.get_gender(),
        user_info.get_email_address(),
        user_info.get_profile_picture(),
        user_info.get_address()
      ],
      callback
    );
  }
  //diplaying the profile
  getSpecificUser(userInfoID, callback) {
    var sql = "SELECT * FROM restaurant_review.user_info WHERE user_id = ?";
    db.query(sql, userInfoID, callback);
  }
  updateUserInfo(user_info, callback) {
    var sql =
      "UPDATE user_info SET password = ?, first_name = ?, last_name = ?, mobile_number = ?, gender = ?, email_address = ?, profile_picture = ?, address = ? WHERE user_id = ?";
    return db.query(
      sql,
      [
        user_info.get_password(),
        user_info.get_first_name(),
        user_info.get_last_name(),
        user_info.get_mobile_number(),
        user_info.get_gender(),
        user_info.get_email_address(),
        user_info.get_profile_picture(),
        user_info.get_address(),
        user_info.get_user_id()
      ],
      callback
    );
  }
  deleteUserInfo(user_infoID, callback) {
    var sql = "DELETE from user_info WHERE user_id = ?";
    return db.query(sql, user_infoID, callback);
  }
  //for login
  loginUser(user_id, callback) {
    var sql = "SELECT * from restaurant_review.user_info WHERE user_id = ?"
    db.query(sql, user_id, callback)
 }
 //this is called in the forget password link in reset.html
 updatePassword(userInfo, callback) {
   var sql = "UPDATE user_info SET password = ? WHERE user_id = ?"
   db.query(sql, [userInfo.get_password(), userInfo.get_user_id()], callback)
 }
}

module.exports = UserInfosDB;
