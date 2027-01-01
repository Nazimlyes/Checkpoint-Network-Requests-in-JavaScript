const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const locationText = document.getElementById("location");
const tempText = document.getElementById("temperature");
const descText = document.getElementById("description");
const errorText = document.getElementById("error-message");

const weatherDescriptions = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Foggy",
  51: "Light drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Light snow",
  80: "Rain showers",
  95: "Thunderstorm"
};

searchBtn.addEventListener("click", getWeather);

function getWeather() {
  const city = cityInput.value.trim();

  locationText.textContent = "";
  tempText.textContent = "";
  descText.textContent = "";
  errorText.textContent = "";

  if (!city) {
    errorText.textContent = "Please enter a city name.";
    return;
  }

  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

  fetch(geoUrl)
    .then(response => response.json())
    .then(geoData => {
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found.");
      }

      const place = geoData.results[0];
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current_weather=true`;

      return fetch(weatherUrl)
        .then(response => response.json())
        .then(weatherData => {
          const current = weatherData.current_weather;
          const description = weatherDescriptions[current.weathercode] || "Unknown weather";

          locationText.textContent = `${place.name}, ${place.country}`;
          tempText.textContent = `${current.temperature} °C`;
          descText.textContent = description;
        });
    })
    .catch(error => {
      errorText.textContent = error.message;
    });
}
