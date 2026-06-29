const API_KEY = "F2SESD5UQRX7YD5EWTQMF24K3";

async function getWeather(location) {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch weather");
  }

  const data = await response.json();

  if (
     !data.resolvedAddress ||
     !data.resolvedAddress.toLowerCase().includes(location.toLowerCase())
  ) {
     throw new Error("Location not found");
  }

  return processWeatherData(data);
}

function processWeatherData(data){
    return{
    location: data.resolvedAddress,
    temperature: data.currentConditions.temp,
    feelsLike: data.currentConditions.feelslike,
    condition: data.currentConditions.conditions,
    humidity: data.currentConditions.humidity,
    windSpeed: data.currentConditions.windspeed,
    };
}
export default getWeather;