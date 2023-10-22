function getCuisines(element) {
    var selectedCuisine = element.getAttribute("item")
    var request = new XMLHttpRequest()
    var path = "http://127.0.0.1:8080/cuisines/" + selectedCuisine
    request.open('GET', path, true )
    request.onload = function() {
        //variable below used for storing all the restauants that are going to be displayed by the selected cuisine
        var cuisineRestaurantId = ""
        //the response text given is all the restaurants with the selected cuisine
        cuisine_array = JSON.parse(request.responseText)
        for (var count = 0; count < cuisine_array.length; count++) {
            //put all the restaurant ids that are going to be displayed by the selected cuisine together in a string 
            //seperate all the ids with a ","
            cuisineRestaurantId = cuisineRestaurantId + "," + cuisine_array[count]._id
        }
        //put it in the session storage so that it can be sorted later (display restaurants function in restaurant.js)
        sessionStorage.setItem("cuisines", cuisineRestaurantId)
    }
    request.send()
    location.reload()
}
function getTypeOfRestaurant(element) {
    var selectedTypeOfRestaurant = element.getAttribute("item")
    var request = new XMLHttpRequest()
    var path = "http://127.0.0.1:8080/type/" + selectedTypeOfRestaurant
    request.open('GET', path, true )
    request.onload = function() {
        //variable below used for storing all the restauants that are going to be displayed by the selected restaurant type
        var typeOfRestaurantId = ""
        //the response text given is all the restaurants with the selected restaurant type
        type_of_restaurant_array = JSON.parse(request.responseText)
        for (var count = 0; count < type_of_restaurant_array.length; count++) {
            //put all the restaurant ids that are going to be displayed by the selected restaurant type together in a string 
            //seperate all the ids with a ","
            typeOfRestaurantId = typeOfRestaurantId + "," + type_of_restaurant_array[count]._id
        }
        //put it in the session storage so that it can be sorted later (display restaurants function in restaurant.js)
        sessionStorage.setItem("Restaurant_Type", typeOfRestaurantId)
    }
    request.send()
    location.reload()
}
function removeSorting() {
    //called when the remove sorting is clicked (displayed in the main page and sorting.html)
    //removes all the session storage used for sorting (restaurant.js takes in these values and without these values it will be null)
    sessionStorage.removeItem("Restaurant_Type")
    sessionStorage.removeItem("cuisines")
    location.reload()
}