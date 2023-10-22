function getRestaurantData() {
    //function is called in main.js when the window is loaded
    var request = new XMLHttpRequest()
    request.open('GET', restaurant_url, true)
    request.onload = function() {
        restaurant_array = JSON.parse(request.responseText)
        //get the data then display the restaurants
        displayRestaurants()
    }
    request.send();
}
function displayRestaurants() {
    //restaurantsTable is inside the index.html
    var table = document.getElementById("restaurantsTable")
    var restaurantCount = 0
    //get the cuisine selected restaurants (selected from the sorting.html)
    var checkCuisine = sessionStorage.getItem("cuisines")
    //get the restaurant type selected restaurants (selected from the sorting.html)
    var checkRestaurantType = sessionStorage.getItem("Restaurant_Type")

    //there are 4 possibilities when sorting
    //can also refer to sorting.js first

    //possibility 1: A cuisine is selected and a restaurant type is selected
    if (checkCuisine!=null && checkRestaurantType!=null) {
        //get all the restaurant ids to be displayed based on cuisines
        recieve = sessionStorage.getItem("cuisines")
        //put everything inside the an array by spliiting it up
        var cuisine_array = recieve.split(",")
        //repeat for type of restaurant
        recieve2 = sessionStorage.getItem("Restaurant_Type")
        var type_of_restaurant_array = recieve2.split(",")
        //set the innerHTML to be nothing
        table.innerHTML = ''
        for (var count = 0; count < restaurant_array.length; count++) {
            //get the data from the restaurant array which has data when it was called in the getRestaurantData function (on top)
            var thumbnail = restaurant_array[count].thumb
            var title = restaurant_array[count].title
            var typeOfRestaurant = restaurant_array[count].type_of_restaurant
            var rating = restaurant_array[count].rating
            var restaurantId = restaurant_array[count]._id.toString()
            //if the cuisine that is going to be displayed matches the one of the restaurant cuisines and restaurant types selected
            if (cuisine_array.includes(restaurantId) && type_of_restaurant_array.includes(restaurantId)) {
                var cell = '<div class="col-xl-4 display-restaurant">\
                <img class="restaurant-thumb"\
                src="' + thumbnail + ' " alt="Image Where?" item="' + count + '" data-toggle="modal" data-target="#restaurantModal" onClick="showRestaurantDetails(this)">\
                <p class="restaurant-title" item="' + count + '">' + title + '</p> <p class="restaurant-type" item="' + count + '">' + typeOfRestaurant + '</p>\
                <img class="restaurant-rating" src="/images/star.jpg">\
                <p class="restaurant-rating-text" item="' + count + '">' + rating + ' rating</p></div>'

                table.insertAdjacentHTML('beforeend', cell)
                restaurantCount++;
            }
        }
        document.getElementById("parent").textContent = "";
    }

    //possibility 2: Only a cuisine is selected
    else if (checkCuisine!=null && checkRestaurantType==null) {
        //get all the restaurant ids to be displayed based on cuisines
        recieve = sessionStorage.getItem("cuisines")
        //put everything inside the an array by spliiting it up
        var cuisine_array = recieve.split(",")
        //set the innerHTML to be nothing
        table.innerHTML = ''
        for (var count = 0; count < restaurant_array.length; count++) {
            //get the data from the restaurant array which has data when it was called in the getRestaurantData function (on top)
            var thumbnail = restaurant_array[count].thumb
            var title = restaurant_array[count].title
            var typeOfRestaurant = restaurant_array[count].type_of_restaurant
            var rating = restaurant_array[count].rating
            var restaurantId = restaurant_array[count]._id.toString()
            //if the cuisine that is going to be displayed matches the one of the restaurant cuisines selected
            if (cuisine_array.includes(restaurantId)) {
                var cell = '<div class="col-xl-4 display-restaurant">\
                <img class="restaurant-thumb"\
                src="' + thumbnail + ' " alt="Image Where?" item="' + count + '" data-toggle="modal" data-target="#restaurantModal" onClick="showRestaurantDetails(this)">\
                <p class="restaurant-title" item="' + count + '">' + title + '</p> <p class="restaurant-type" item="' + count + '">' + typeOfRestaurant + '</p>\
                <img class="restaurant-rating" src="/images/star.jpg">\
                <p class="restaurant-rating-text" item="' + count + '">' + rating + ' rating</p></div>'

                table.insertAdjacentHTML('beforeend', cell)
                restaurantCount++;
            }
        }
        document.getElementById("parent").textContent = "";
    }

    //possibility 3: Only a restaurant type is selected
    else if (checkRestaurantType!=null && checkCuisine==null) {
        //get all the restaurant ids to be displayed based on restaurant type
        recieve = sessionStorage.getItem("Restaurant_Type")
        //put everything inside the an array by spliiting it up
        var type_of_restaurant_array = recieve.split(",")
        //set the innerHTML to be nothing
        table.innerHTML = ''
        for (var count = 0; count < restaurant_array.length; count++) {
            //get the data from the restaurant array which has data when it was called in the getRestaurantData function (on top)
            var thumbnail = restaurant_array[count].thumb
            var title = restaurant_array[count].title
            var typeOfRestaurant = restaurant_array[count].type_of_restaurant
            var rating = restaurant_array[count].rating
            var restaurantId = restaurant_array[count]._id.toString()
            //if the cuisine that is going to be displayed matches the one of the restaurant type selected
            if (type_of_restaurant_array.includes(restaurantId)) {
                var cell = '<div class="col-xl-4 display-restaurant">\
                <img class="restaurant-thumb"\
                src="' + thumbnail + ' " alt="Image Where?" item="' + count + '" data-toggle="modal" data-target="#restaurantModal" onClick="showRestaurantDetails(this)">\
                <p class="restaurant-title" item="' + count + '">' + title + '</p> <p class="restaurant-type" item="' + count + '">' + typeOfRestaurant + '</p>\
                <img class="restaurant-rating" src="/images/star.jpg">\
                <p class="restaurant-rating-text" item="' + count + '">' + rating + ' rating</p></div>'

                table.insertAdjacentHTML('beforeend', cell)
                restaurantCount++;
            }
        }
        document.getElementById("parent").textContent = "";
    }

    //possibility 4: There is no cuisine or restaurant type selected (default setting / display all restaurants)
    else {
        //set the innerHTML to be nothing
        table.innerHTML = ''
        totalRestaurants = restaurant_array.length
        for (var count = 0; count < restaurant_array.length; count++) {
            //get the data from the restaurant array which has data when it was called in the getRestaurantData function (on top)
            var thumbnail = restaurant_array[count].thumb
            var title = restaurant_array[count].title
            var typeOfRestaurant = restaurant_array[count].type_of_restaurant
            var rating = restaurant_array[count].rating
            var cell = '<div class="col-xl-4 display-restaurant">\
            <img class="restaurant-thumb"\
            src="' + thumbnail + ' " alt="Image Where?" item="' + count + '" data-toggle="modal" data-target="#restaurantModal" onClick="showRestaurantDetails(this)">\
            <p class="restaurant-title" item="' + count + '">' + title + '</p> <p class="restaurant-type" item="' + count + '">' + typeOfRestaurant + '</p>\
            <img class="restaurant-rating" src="/images/star.jpg">\
            <p class="restaurant-rating-text" item="' + count + '">' + rating + ' rating</p></div>'
            table.insertAdjacentHTML('beforeend', cell)
            restaurantCount++;
        }
        document.getElementById("parent").textContent = "";
    }
}
function showRestaurantDetails(element) {
    //called when a restaurant icon is clicked in the main page
    var item = element.getAttribute("item")
    restaurantSelected = item
    document.getElementById("restaurantTitle").textContent = restaurant_array[item].title
    document.getElementById("restaurantThumb").src = restaurant_array[item].thumb
    document.getElementById("restaurantThumb2").src = restaurant_array[item].thumb2
    document.getElementById("restaurantThumb3").src = restaurant_array[item].thumb3
    
    document.getElementById("restaurantDescription").textContent = restaurant_array[item].description
    document.getElementById("restaurantTypeOfRestaurant").textContent = restaurant_array[item].type_of_restaurant
    document.getElementById("restaurantLocation").textContent = restaurant_array[item].location
    document.getElementById("restaurantOpeningHours").textContent = restaurant_array[item].opening_hours
    document.getElementById("restaurantCuisines").textContent = restaurant_array[item].cuisines
    document.getElementById("restaurantRating").textContent = restaurant_array[item].rating
}