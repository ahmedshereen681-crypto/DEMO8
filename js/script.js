"use strict";


// ==========================
// Get HTML Elements


let cityInput = document.getElementById("cityInput");

let weatherBtn = document.getElementById("weatherBtn");

let weatherResult = document.getElementById("weatherResult");


// ==========================
// Button


weatherBtn.addEventListener("click", function () {

    let city = cityInput.value.trim();


    // Check input

    if (city === "") {

        alert("Please enter city name");

        return;
    }


    getWeather(city);

});


// ==========================
// Get Weather


async function getWeather(city) {

    try {

        weatherResult.style.display = "block";

        weatherResult.innerHTML = "Loading...";


        // ==========================
        // Get City Coordinates
     

        let locationResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );


        let locationData = await locationResponse.json();


        // Check city

        if (!locationData.results) {

            weatherResult.innerHTML = "City not found";

            return;
        }


        let latitude = locationData.results[0].latitude;

        let longitude = locationData.results[0].longitude;

        let cityName = locationData.results[0].name;

        let country = locationData.results[0].country;


        // ==========================
        // Get Weather
        

        let weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`
        );


        let weatherData = await weatherResponse.json();


        let currentWeather = weatherData.current;


        // ==========================
        // Display Weather
       

        weatherResult.innerHTML = `

            <h2>
                ${cityName}, ${country}
            </h2>

            <p class="temperature">
                🌡️ ${currentWeather.temperature_2m}°C
            </p>

            <p>
                💧 Humidity:
                ${currentWeather.relative_humidity_2m}%
            </p>

            <p>
                💨 Wind:
                ${currentWeather.wind_speed_10m} km/h
            </p>

        `;


    } catch (error) {

        weatherResult.innerHTML =
            "Something went wrong. Please try again.";

        console.log(error);

    }

}