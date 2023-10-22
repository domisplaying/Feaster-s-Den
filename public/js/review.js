function fetchReviews() {
    //function is called when the restaurants-modal.html is displayed
    var request = new XMLHttpRequest()

    request.open('GET', review_url, true)
    //get all the reviews

    request.onload = function() {
        review_array = JSON.parse(request.responseText)
        displayReviews()
    }
    request.send()
    
}
function displayReviews() {
    //get the logged in user 
    var loggedInUser = sessionStorage.getItem("loggedInUser")
    totalReviews = review_array.length
    //add 1 to the restaurant selected as the restaurant array starts at 0 while the mysql database starts at 1
    restaurantSelected = parseInt(restaurantSelected) + 1
    //set the review body to nothing
    document.getElementById("reviewBody").textContent = ""

    for (var i = 0; i < review_array.length; i++) {
        if (review_array[i].restaurant_id == restaurantSelected) {
            //if the review.user_id diplayed is equal to the logged in user it will display the review with the edit and review
            if (review_array[i].user_id == loggedInUser) {
                var html = '<div class="col-3"></div>\
                <div class="col-9" style="border: 1px solid purple; border-radius:20px; padding: 15px;">\
                <p class="details-title">' + review_array[i].user_id + '</p>\
                <img src="' + review_array[i].profile_picture + '" style="width:40px; float:left;">\
                <img src="images/delete-thrash.png" onClick="deleteReview(this)" item="' + review_array[i]._id + '" style="width:40px; float:right; cursor:pointer;">\
                <img src="images/edit.png" onClick="reviewSelected(this)" item="' + review_array[i]._id + '" data-toggle="modal" data-target="#updateReviewModal" style="width:40px; float:right; cursor:pointer;">\
                <p id="rating' + i + '"></p>\
                <p class="details-text">' + review_array[i].review + '</p>\
                <p class="details-text">' + review_array[i].date_posted + '</p>\
                </div>'
                document.getElementById("reviewBody").insertAdjacentHTML('beforeend', html)

                var star = ""
                for (var j = 0; j < review_array[i].rating; j++) {
                    star += "<img src='images/star.jpg' style='width:40px' />"
                }
                document.getElementById("rating" + i).insertAdjacentHTML("beforebegin", star)
            }
            else {
                //display the review without the edit and delete
                var html = '<div class="col-3"></div>\
                <div class="col-9" style="border: 1px solid purple; border-radius:20px; padding: 15px;">\
                <p class="details-title">' + review_array[i].user_id + '</p>\
                <img src="' + review_array[i].profile_picture + '" style="width:40px; float:left;">\
                <p id="rating' + i + '"></p>\
                <p class="details-text">' + review_array[i].review + '</p>\
                <p class="details-text">' + review_array[i].date_posted + '</p>\
                </div>'
                document.getElementById("reviewBody").insertAdjacentHTML('beforeend', html)

                var star = ""
                for (var j = 0; j < review_array[i].rating; j++) {
                    star += "<img src='images/star.jpg' style='width:40px' />"
                }
                document.getElementById("rating" + i).insertAdjacentHTML("beforebegin", star)
            }
        }
    }
    //if the there is the user is logged in it will show the add review
    if (loggedInUser != null) {
        var newReviewData = document.getElementById("addAReview")
        newReviewData.innerHTML = ''
        var addAReviewHTML = '<div class="add-a-review"><p data-toggle="modal" data-target="#newReviewModal">Write a review!</p></div>'
        newReviewData.insertAdjacentHTML('beforeend', addAReviewHTML)
    }
    //if the user is not logged in it will not display the add review
    else {
        var newReviewData = document.getElementById("addAReview")
        newReviewData.innerHTML = ''
    }
}
function publishReview() {
    var loggedInUser = sessionStorage.getItem("loggedInUser")
    var review = new Object() 

    //variables needed to be sent for publishing a review
    review.user_id = loggedInUser
    review.restaurant_id = restaurantSelected
    review.review = document.getElementById("newReview").value
    //set date posted to null as the reviewController will already put in the date
    review.date_posted = null

    //variables below used for checking which rating radion button was clicked (in newReview-modal.html)
    var checkRating1 = document.getElementById("addRating1")
    var checkRating2 = document.getElementById("addRating2")
    var checkRating3 = document.getElementById("addRating3")
    var checkRating4 = document.getElementById("addRating4")
    var checkRating5 = document.getElementById("addRating5")

    if (checkRating1.checked==true) {
        review.rating = document.getElementById("addRating1").value
    }
    else if (checkRating2.checked==true) {
        review.rating = document.getElementById("addRating2").value
    }
    else if (checkRating3.checked==true) {
        review.rating = document.getElementById("addRating3").value
    }
    else if (checkRating4.checked==true) {
        review.rating = document.getElementById("addRating4").value
    }
    else if (checkRating5.checked==true) {
        review.rating = document.getElementById("addRating5").value
    }
    else {
        review.rating = null
    }
    var newReview = new XMLHttpRequest()

    newReview.open("POST", "http://127.0.0.1:8080/reviews", true)
    newReview.setRequestHeader("Content-Type", "application/json")

    newReview.send(JSON.stringify(review))
    newReview.onload = function () {
        $('#newReviewModal').modal('hide')
        location.reload()
    }
}
function reviewSelected(element) {
    //when user wants to update their review, this function will be called
    //sets the review value inside so that users can see what they have written in the review and can change/update it
    selectedReviewArray = element.getAttribute("item")
    for (var i = 0; i < review_array.length; i++) {
        if (review_array[i]._id == selectedReviewArray) {
            document.getElementById("editReview").value = review_array[i].review
        }
    }    
}
function updateReview() {
    var newUpdate = new Object()
    newUpdate.review = document.getElementById("editReview").value

    //variables below are used for checking the which rating is picked in the (updateReview-modal.html)
    var checkRating1 = document.getElementById("editRating1")
    var checkRating2 = document.getElementById("editRating2")
    var checkRating3 = document.getElementById("editRating3")
    var checkRating4 = document.getElementById("editRating4")
    var checkRating5 = document.getElementById("editRating5")
    if (checkRating1.checked==true) {
        newUpdate.rating = parseInt(document.getElementById("editRating1").value)
    }
    else if (checkRating2.checked==true) {
        newUpdate.rating = parseInt(document.getElementById("editRating2").value)
    }
    else if (checkRating3.checked==true) {
        newUpdate.rating = parseInt(document.getElementById("editRating3").value)
    }
    else if (checkRating4.checked==true) {
        newUpdate.rating = parseInt(document.getElementById("editRating4").value)
    }
    else if (checkRating5.checked==true) {
        newUpdate.rating = parseInt(document.getElementById("editRating5").value)
    }
    else {
        newUpdate.rating = null
    }


    var path = "http://127.0.0.1:8080/reviews/" + selectedReviewArray
    var updateReview = new XMLHttpRequest()
    updateReview.open("PUT", path, true)
    updateReview.setRequestHeader("Content-Type", "application/json")
    updateReview.send(JSON.stringify(newUpdate))
    updateReview.onload = function () {
        alert("Updated Review")
        $('#updateReviewModal').modal('hide')
        location.reload()
    }

}
function deleteReview(element) {
    //called when the user clicks on the thrash icon on their review (on restaurants-modal.html and display reviews function which is on top)
    var response = confirm("Are you sure you want to delete this review?")
    if (response == true) {
        var reviewSelected = element.getAttribute("item")
        var deleteReview = new XMLHttpRequest()
        var path = "http://127.0.0.1:8080/reviews/" + reviewSelected
        deleteReview.open("DELETE", path, true)
        deleteReview.send()
        alert("Your review has been deleted")
        location.reload()
    }
}