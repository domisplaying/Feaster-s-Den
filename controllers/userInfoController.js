"use strict";

const UserInfosDB = require('../models/UserInfosDB');
const UserInfo = require('../models/UserInfo');
const NewPassword = require('../models/newPassword');
const sgMail = require('@sendgrid/mail');
const bcrypt = require('bcryptjs');

var userInfosDB = new UserInfosDB();

function addUserInfo(request, respond) {
    var passwordBeforeBycrypt = request.body.password || '';
    var password = bcrypt.hashSync(passwordBeforeBycrypt, 10);
    var userInfo = new UserInfo(
        request.body.user_id,
        password,
        request.body.first_name,
        request.body.last_name,
        request.body.mobile_number,
        request.body.gender,
        request.body.email_address,
        request.body.profile_picture || 'images/default-user-picture.jpg',
        request.body.address
    );
    userInfosDB.addUserInfo(userInfo, function (error, result) {
        if (error) {
            respond.json(error);
        } else {
            respond.json(result);
        }
    });
}

function getSpecificUser(request, respond) {
    var userInfoID = request.params.id;
    userInfosDB.getSpecificUser(userInfoID, function (error, result) {
        if (error) {
            respond.json(error);
        } else {
            respond.json(result);
        }
    });
}

function updateUserInfo(request, respond) {
    var passwordBeforeBycrypt = request.body.password || '';
    var password = bcrypt.hashSync(passwordBeforeBycrypt, 10);
    var user_info = new UserInfo(
        request.params.id,
        password,
        request.body.first_name,
        request.body.last_name,
        request.body.mobile_number,
        request.body.gender,
        request.body.email_address,
        request.body.profile_picture || 'images/default-user-picture.jpg',
        request.body.address,
        request.params.id
    );
    userInfosDB.updateUserInfo(user_info, function (error, result) {
        if (error) {
            respond.json(error);
        } else {
            respond.json(result);
        }
    });
}

function deleteUserInfo(request, respond) {
    var userInfoID = request.params.id;
    userInfosDB.deleteUserInfo(userInfoID, function (error, result) {
        if (error) {
            respond.json(error);
        } else {
            respond.json(result);
        }
    });
}

function loginUser(request, respond) {
    var user_id = request.body.user_id;
    var password = request.body.password;
    userInfosDB.loginUser(user_id, function (error, result) {
        if (error || !result || result.length === 0) {
            respond.json(false);
        } else {
            const hash = result[0].password;
            var flag = bcrypt.compareSync(password, hash);
            if (flag) {
                respond.json(result);
            } else {
                respond.json(false);
            }
        }
    });
}

function checkForgetCredentials(request, respond) {
    var user_id = request.body.user_id;
    userInfosDB.loginUser(user_id, function (error, result) {
        if (error || !result || result.length === 0) {
            respond.json(false);
        } else {
            respond.json(true);
        }
    });
}

function sendEmail(request, respond) {
    var email_address = request.body.email_address;
    var apiKey = process.env.SENDGRID_API_KEY;
    if (!apiKey) {
        return respond.json({
            result: "demo",
            message: "Demo mode: password reset is available directly at /reset.html"
        });
    }
    sgMail.setApiKey(apiKey);
    const baseUrl = process.env.APP_BASE_URL || 'http://127.0.0.1:8080';
    const msg = {
        to: email_address,
        from: process.env.SENDGRID_FROM_EMAIL || 'noreply@feastersden.app',
        subject: 'Password Reset',
        text: 'Link to reset password: ' + baseUrl + '/reset.html',
        html: '<strong>' + baseUrl + '/reset.html</strong>'
    };
    sgMail
        .send(msg)
        .then(() => {
            respond.json({ result: "success" });
        })
        .catch((error) => {
            console.error(error);
            respond.json({ result: "fail" });
        });
}

function resetPassword(request, respond) {
    var passwordBeforeBycrypt = request.body.password || '';
    var password = bcrypt.hashSync(passwordBeforeBycrypt, 10);
    var user_info = new NewPassword(password, request.params.id);
    userInfosDB.updatePassword(user_info, function (error, result) {
        if (error) {
            respond.json(error);
        } else {
            respond.json(result);
        }
    });
}

module.exports = {
    addUserInfo,
    getSpecificUser,
    updateUserInfo,
    deleteUserInfo,
    loginUser,
    checkForgetCredentials,
    sendEmail,
    resetPassword
};
