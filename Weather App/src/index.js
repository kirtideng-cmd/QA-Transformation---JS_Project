import "./style.css";
import getWeather from "./api";
import displayWeather from "./dom";

const form = document.getElementById("weather-form");
const input = document.getElementById("location-input");
const toggleBtn = document.getElementById("toggle-unit");
const weatherCard = document.getElementById("weather-card");
const loading = document.getElementById("loading");

let currentWeather = null;
let isCelsius = false;

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const location = input.value;

  try {
    loading.classList.remove("hidden");

    const weatherData = await getWeather(location);

    currentWeather = weatherData;

    // THIS WAS MISSING
    displayWeather(currentWeather, isCelsius);

  } catch (error) {
    console.log(error);

    weatherCard.innerHTML = `
      <p>Location Not Found! Try Again</p>
    `;
  } finally {
    loading.classList.add("hidden");
  }
});

// Keep toggle OUTSIDE submit
toggleBtn.addEventListener("click", () => {
  if (!currentWeather) return;

  isCelsius = !isCelsius;

  displayWeather(currentWeather, isCelsius);
});