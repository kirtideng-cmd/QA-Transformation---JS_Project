function convertToCelsius(temp){
    return ((temp - 32) * 5) / 9;
}
function displayWeather(weather, isCelsius){
    const weatherCard = document.getElementById("weather-card");

    const temperature = isCelsius
    ? convertToCelsius(weather.temperature).toFixed(1)
    : weather.temperature;

    const feelsLike = isCelsius
    ? convertToCelsius(weather.feelsLike).toFixed(1)
    : weather.feelsLike;

    const unit = isCelsius ? "°C" : "°F";

    weatherCard.innerHTML = `
        <h2>${weather.location}</h2>
        <h1>${temperature}${unit}</h1>
        <p>${weather.condition}</p>
        <p>Feels Like: ${feelsLike}${unit}</p>
        <p>Humidity: ${weather.humidity}%</p>
        <p>Wind Speed: ${weather.windSpeed} km/h</p>
    `;
    updateBackground(weather.condition);
}

function updateBackground(condition){
    const body = document.body;
    const weatherCondition = condition.toLowerCase();

     if (weatherCondition.includes("rain")) {
        body.style.backgroundColor = "#87CEEB";
    } else if (weatherCondition.includes("cloud")) {
        body.style.backgroundColor = "#B0BEC5";
    } else if (weatherCondition.includes("clear")) {
        body.style.backgroundColor = "#FFD54F";
    } else if (weatherCondition.includes("snow")) {
        body.style.backgroundColor = "#E1F5FE";
    } else {
        body.style.backgroundColor = "#F5F5F5";
    }
}
export default displayWeather;