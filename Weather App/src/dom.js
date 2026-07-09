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
    body.style.background =
        "linear-gradient(135deg, #3A6073, #16222A)";
}
else if (weatherCondition.includes("cloud")) {
    body.style.background =
        "linear-gradient(135deg, #757F9A, #D7DDE8)";
}
else if (weatherCondition.includes("clear")) {
    body.style.background =
        "linear-gradient(135deg, #56CCF2, #F2C94C)";
}
else if (weatherCondition.includes("snow")) {
    body.style.background =
        "linear-gradient(135deg, #E6DADA, #274046)";
}
else {
    body.style.background =
        "linear-gradient(135deg, #2C3E50, #BDC3C7)";
}
}
export default displayWeather;