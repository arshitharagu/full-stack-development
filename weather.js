const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");

async function getWeather() {

    const city = cityInput.value.trim();

    if (!city) {
        alert("Enter a city name");
        return;
    }

    try {

        weatherCard.innerHTML =
        "<h2>Loading...</h2>";

        const response =
        await fetch(
        `https://wttr.in/${city}?format=j1`
        );

        const data =
        await response.json();

        const current =
        data.current_condition[0];

        weatherCard.innerHTML = `

        <h2>${city.toUpperCase()}</h2>

        <h1>${current.temp_C}°C</h1>

        <p>${current.weatherDesc[0].value}</p>

        <div class="weather-details">

            <div class="detail-box">
                <h3>Humidity</h3>
                <p>${current.humidity}%</p>
            </div>

            <div class="detail-box">
                <h3>Wind</h3>
                <p>${current.windspeedKmph} km/h</p>
            </div>

            <div class="detail-box">
                <h3>Feels Like</h3>
                <p>${current.FeelsLikeC}°C</p>
            </div>

        </div>

        `;

    }

    catch(error){

        console.log(error);

        weatherCard.innerHTML = `

        <h2>Unable to fetch weather data</h2>

        `;

    }

}

searchBtn.addEventListener(
"click",
getWeather
);