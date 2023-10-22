function registerMe() {
    //called when the user clicks on "Don't have an account?" in the login-modal.html
    //takes in all the values that will be sent
    var newUser = new Object()
    newUser.user_id = document.getElementById("registerUsername").value
    newUser.mobile_number = document.getElementById("registerMobileNumber").value
    newUser.password = document.getElementById("testing").value
    newUser.email_address = document.getElementById("registerEmail").value
    newUser.first_name = document.getElementById("registerFirstName").value
    newUser.last_name = document.getElementById("registerLastName").value

    //variable below is to check which button for the gender was clicked
    var male = document.getElementById("registerGender1")
    if (male.checked==true) {
        //if the male button was clicked it will take the value of that button which is male
        newUser.gender = document.getElementById("registerGender1").value
    } 
    else {
        //if the female button was clicked it will take the value of that button which is female
        newUser.gender = document.getElementById("registerGender2").value
    }
    //New user will be registered with the default profile picture
    newUser.profile_picture = "/images/default-user-picture.jpg"
    newUser.address = document.getElementById("registerAddress").value
    var resgisterUser = new XMLHttpRequest()

    resgisterUser.open("POST", "http://127.0.0.1:8080/userInfos", true)
    resgisterUser.setRequestHeader("Content-Type", "application/json")

    resgisterUser.send(JSON.stringify(newUser))
    resgisterUser.onload = function () {
        alert("Registration successful")
        $('#registerModal').modal('hide')
    }
}