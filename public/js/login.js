function navbarRight() {
    //the function is called when the window is loaded (in main.js there is a window.onload function)
    var token = sessionStorage.getItem("loggedInUser")
    if (token != null) {
        //if there is a user logged in this will be executed and displayed
        var loginUser = new XMLHttpRequest()
        var path = "http://127.0.0.1:8080/userInfos/" + token

        loginUser.open("POST", path, true)
        loginUser.setRequestHeader("Content-Type", "application/json")

        loginUser.send()
        loginUser.onload = function() {
        userInformation = JSON.parse(loginUser.responseText)
        var profile_picture = userInformation[0].profile_picture

        var navbarData = document.getElementById("navbarData")
        navbarData.innerHTML = ''
        var loginHTML = '<img class="nav-bar-images" src="' + profile_picture + '"></li>\
        <p class="logintext" id="loginMenu" data-toggle="modal" data-target="#profileModal" onclick="showProfileDetails()">' + token + '</p></li>'
        navbarData.insertAdjacentHTML('beforeend', loginHTML)
        }
    }
    else {
        //no user it will display the below which is the default profile picture and login
        var navbarData = document.getElementById("navbarData")
        navbarData.innerHTML = ''
        var loginHTML = '<img class="nav-bar-images" src="images/default-user-picture.jpg"></li>\
        <p class="logintext" id="loginMenu" data-toggle="modal" data-target="#loginModal">Login</p></li>'
        navbarData.insertAdjacentHTML('beforeend', loginHTML)
    }
}

function loginMe() {
    //in the login modal when the user clicks login, this function will be called
    var loginUser = new XMLHttpRequest()

    loginUser.open("POST", "http://127.0.0.1:8080/login", true)
    loginUser.setRequestHeader("Content-Type", "application/json")


    var loadUser = new Object()
    loadUser.user_id = document.getElementById("loginUsername").value
    loadUser.password = document.getElementById("loginPassword").value

    loginUser.send(JSON.stringify(loadUser))
    loginUser.onload = function () {
        userInformation = JSON.parse(loginUser.responseText)
        if (userInformation != false) {
            //when the information given is correct it will get all the userinformation and store the username
            $('#loginModal').modal('hide')
            sessionStorage.setItem("loggedInUser", userInformation[0].user_id)
            alert("You have successfully logged in!")
            loggedInUser = userInformation[0].user_id
            location.reload()
        }
        else {
            //if the username or password is not in the database, it will producr this alert
            alert("Invalid username or password")
        }

    }
}
function logOutAccount() {
    //Remove the the loggedInUser
    //If the loggedInUser is null it will show the default navbar (refer to the navbarRight function on top)
    sessionStorage.removeItem("loggedInUser")
    $('#profileModal').modal('hide')
    location.reload()
}
function showProfileDetails() {
    //this function can only be called when the loggedInUser is not null (when there is a user logged in)
    //It is called when the user clicks on his username on the top right of the screen (In the navbarRight function)
    var loggedInUser = sessionStorage.getItem("loggedInUser")
    var loginUser = new XMLHttpRequest()
    var path = "http://127.0.0.1:8080/userInfos/" + loggedInUser

    loginUser.open("POST", path, true)
    loginUser.setRequestHeader("Content-Type", "application/json")
    //gets the userinformation of the user to be displayed

    loginUser.send()
    loginUser.onload = function() {
        //In the profile-modal.html it is a form but the user information will be inside when loaded
        userInformation = JSON.parse(loginUser.responseText)
        document.getElementById("updateUsername").value = userInformation[0].user_id
        document.getElementById("updateMobileNumber").value = userInformation[0].mobile_number
        document.getElementById("updateEmail").value = userInformation[0].email_address
        document.getElementById("updateFirstName").value = userInformation[0].first_name
        document.getElementById("updateLastName").value = userInformation[0].last_name
        document.getElementById("updateAddress").value = userInformation[0].address
        document.getElementById("target").src = userInformation[0].profile_picture
    }
}
function updateMe() {
    //only called when the user clicks the update (In the profile-modal.html)
    var loggedInUser = sessionStorage.getItem("loggedInUser")
    var updateAccount = new Object()
    updateAccount.mobile_number = document.getElementById("updateMobileNumber").value
    updateAccount.password = document.getElementById("updatePassword").value
    updateAccount.email_address = document.getElementById("updateEmail").value
    updateAccount.first_name = document.getElementById("updateFirstName").value
    updateAccount.last_name = document.getElementById("updateLastName").value
    //variable below is to check which button for the gender was clicked
    var male = document.getElementById("updateGender1")
    //below is for profile picture
    //it could be either the default one or the one the user put inside
    var profile = document.getElementById("target").src

    if (male.checked==true) {
        //if the male button was clicked it will take the value of that button which is male
        updateAccount.gender = document.getElementById("updateGender1").value
    } 
    else {
        //if the female button was clicked it will take the value of that button which is female
        updateAccount.gender = document.getElementById("updateGender2").value
    }

    updateAccount.address = document.getElementById("updateAddress").value
    
    //if it is the default user profile picture
    if (profile == "/images/default-user-picture.jpg") {
        //it will put inside the same profile picture as if nothing is sent, it will be null
        updateAccount.profile_picture = "/images/default-user-picture.jpg"
    }
    else {
        //use the non default profile picture inside the profile picture src
        updateAccount.profile_picture = profile
    }

    //update the profile
    var path = "http://127.0.0.1:8080/userInfos/" + loggedInUser
    var updateUser = new XMLHttpRequest()
    updateUser.open("PUT", path, true)
    updateUser.setRequestHeader("Content-Type", "application/json")
    updateUser.send(JSON.stringify(updateAccount))
    updateUser.onload = function() {
        alert("Your account has been updated")
        $('#profileModal').modal('hide')
        location.reload()
    }

}
function deleteAccount() {
    //called in the profile-modal.html
    //gets the loggedIn userid and deletes the user
    var token = sessionStorage.getItem("loggedInUser")
    var deleteUser = new XMLHttpRequest()
    var path = "http://127.0.0.1:8080/userInfos/" + token
    deleteUser.open("DELETE", path, true)
    alert("Your account has been successfully deleted")
    $('#deleteModal').modal('hide')
    $('#profileModal').modal('hide')
    deleteUser.send()
    //logout
    sessionStorage.removeItem("loggedInUser")
    location.reload() 
}
function encode() {
    //this is all for showing the image in the profile-modal.html when the user puts an image or shows the default profile picture
    var selectedFile = document.getElementById("profile_picture").files
    if (selectedFile.length > 0) {
        var imageFile = selectedFile[0]
        var fileReader = new FileReader()
        fileReader.onload = function (fileLoadedEvent) {
            picture = fileLoadedEvent.target.result
            var newImage = document.getElementById("target")
            newImage.src = picture
        }
        fileReader.readAsDataURL(imageFile)
    }
}