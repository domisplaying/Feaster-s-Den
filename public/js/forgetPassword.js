function emailLink() {    
    //emailLink function called from the forgetPassword-modal
    //call in the checkForgetCredentials from userInfoController
    var forgetUser = new XMLHttpRequest()

    forgetUser.open("POST", "http://127.0.0.1:8080/check", true)
    forgetUser.setRequestHeader("Content-Type", "application/json")


    var loadUser = new Object()
    loadUser.user_id = document.getElementById("forgetUsername").value

    forgetUser.send(JSON.stringify(loadUser))
    forgetUser.onload = function () {
        var check = JSON.parse(forgetUser.responseText)
        //it will return true if the username exist 
        if (check==true) {
            //send a link to the email given
            var emailUser = new XMLHttpRequest()
            emailUser.open("POST", "http://127.0.0.1:8080/email", true)
            emailUser.setRequestHeader("Content-Type", "application/json")
            var sendEmail = new Object()
            sendEmail.email_address = document.getElementById("forgetEmail").value
            emailUser.send(JSON.stringify(sendEmail))
            emailUser.onload = function () {
                alert("Reset password link has been sent to your email")
            }
        }
        //username does not exist give this alert
        else {
            alert("Username does not exist")
        }
    }

}
function resetMe() {
    //called in the reset.html
    var newUsername = document.getElementById("newUsername").value
    var newPassword = document.getElementById("resetPassword").value

    var sendNew = new Object()
    sendNew.password = newPassword
    
    var passwordReset = new XMLHttpRequest()
    var path = "http://127.0.0.1:8080/reset/" + newUsername
    passwordReset.open("PUT", path, true)
    passwordReset.setRequestHeader("Content-Type", "application/json")
    passwordReset.send(JSON.stringify(sendNew))
    passwordReset.onload = function() {
        //after updating send this alert
        alert("Password has been updated please return back to Feaster's Den")
    }
}