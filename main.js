const Button = document.getElementById("search");
const Input = document.getElementById("display");
const country = document.getElementById("country");
const temp = document.getElementById("temp");
const weatherIcon = document.getElementById("a1");
const weatherDescription = document.querySelector(".cloud");
const humidityElement = document.querySelector(".cloud1");
const windSpeedElement = document.querySelectorAll(".cloud1")[1];

// OpenWeatherMap API configuration
const API_KEY = "342ab469f0c5cbc81a80a03f687d5505"; // Your OpenWeatherMap API key
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// fetch("https://openweathermap.org/api")
//   .then((res) => res.jeson())
//   .then((data) => console.log(data));
// );
// Check if API key is configured
if (API_KEY === "YOUR_API_KEY_HERE" || API_KEY.length < 20) {
  console.error(
    "⚠️ API Key not configured! Please get your API key from OpenWeatherMap and replace 'YOUR_API_KEY_HERE' in main.js"
  );
}

// Weather icon mapping
const weatherIcons = {
  "01d": "https://cdn-icons-png.flaticon.com/512/869/869869.png", // clear sky day
  "01n": "https://cdn-icons-png.flaticon.com/512/869/869869.png", // clear sky night
  "02d": "https://cdn-icons-png.flaticon.com/512/414/414927.png", // few clouds day
  "02n": "https://cdn-icons-png.flaticon.com/512/414/414927.png", // few clouds night
  "03d": "https://cdn-icons-png.flaticon.com/512/414/414927.png", // scattered clouds
  "03n": "https://cdn-icons-png.flaticon.com/512/414/414927.png", // scattered clouds
  "04d": "https://cdn-icons-png.flaticon.com/512/414/414927.png", // broken clouds
  "04n": "https://cdn-icons-png.flaticon.com/512/414/414927.png", // broken clouds
  "09d": "https://cdn-icons-png.flaticon.com/512/5421/5421273.png", // shower rain
  "09n": "https://cdn-icons-png.flaticon.com/512/5421/5421273.png", // shower rain
  "10d": "https://cdn-icons-png.flaticon.com/512/5421/5421273.png", // rain day
  "10n": "https://cdn-icons-png.flaticon.com/512/5421/5421273.png", // rain night
  "11d": "https://cdn-icons-png.flaticon.com/512/414/414927.png", // thunderstorm
  "11n": "https://cdn-icons-png.flaticon.com/512/414/414927.png", // thunderstorm
  "13d": "https://cdn-icons-png.flaticon.com/512/414/414927.png", // snow
  "13n": "https://cdn-icons-png.flaticon.com/512/414/414927.png", // snow
  "50d": "https://cdn-icons-png.flaticon.com/512/414/414927.png", // mist
  "50n": "https://cdn-icons-png.flaticon.com/512/414/414927.png", // mist
};

// Fetch weather data from API
async function fetchWeatherData(region) {
  try {
    const url = `${BASE_URL}?q=${encodeURIComponent(
      region
    )}&appid=${API_KEY}&units=metric`;
    console.log("🌤️ Fetching weather data from:", url);

    const response = await fetch(url);

    console.log("📡 Response status:", response.status);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("📊 Weather data received:", data);

    return {
      city: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      weatherDescription: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
      icon: data.weather[0].icon,
      feelsLike: Math.round(data.main.feels_like),
      pressure: data.main.pressure,
      visibility: data.visibility / 1000, // Convert to km
    };
  } catch (error) {
    console.error("Error fetching weather data:", error);

    // Provide specific error messages for common issues
    if (error.message.includes("401")) {
      throw new Error(
        "API key is invalid or not configured. Please check your OpenWeatherMap API key."
      );
    } else if (error.message.includes("404")) {
      throw new Error(
        "City not found. Please check the spelling and try again."
      );
    } else if (error.message.includes("429")) {
      throw new Error("API rate limit exceeded. Please try again later.");
    } else {
      throw error;
    }
  }
}

// Update UI with weather data
function updateWeatherUI(weatherData) {
  console.log("🎨 Updating UI with weather data:", weatherData);

  country.textContent = `${weatherData.city}, ${weatherData.country}`;
  temp.textContent = `${weatherData.temperature}℃`;

  // Temperature-based weather condition logic
  let weatherCondition = "";
  let weatherIconSrc = "";

  if (weatherData.temperature < 0) {
    weatherCondition = "Snowy";
    weatherIconSrc = "https://cdn-icons-png.flaticon.com/512/414/414927.png"; // Snow icon
  } else if (weatherData.temperature < 15) {
    weatherCondition = "Cold & Rainy";
    weatherIconSrc = "https://cdn-icons-png.flaticon.com/512/5421/5421273.png"; // Rain icon
  } else if (weatherData.temperature < 30) {
    weatherCondition = "Rainy";
    weatherIconSrc = "https://cdn-icons-png.flaticon.com/512/5421/5421273.png"; // Rain icon
  } else if (weatherData.temperature < 40) {
    weatherCondition = "Cloudy";
    weatherIconSrc = "https://cdn-icons-png.flaticon.com/512/414/414927.png"; // Cloud icon
  } else {
    weatherCondition = "Hot & Sunny";
    weatherIconSrc = "https://cdn-icons-png.flaticon.com/512/869/869869.png"; // Sun icon
  }

  weatherDescription.textContent = weatherCondition;
  humidityElement.textContent = `${weatherData.humidity}%`;
  windSpeedElement.textContent = `${weatherData.windSpeed} km/h`;

  // Update weather icon based on temperature
  weatherIcon.src = weatherIconSrc;

  console.log("✅ UI updated successfully");
  console.log(
    `🌡️ Temperature: ${weatherData.temperature}°C - Showing: ${weatherCondition}`
  );

  // Add temperature range indicator
  let tempRange = "";
  if (weatherData.temperature < 0) tempRange = "❄️ Very Cold";
  else if (weatherData.temperature < 15) tempRange = "🥶 Cold";
  else if (weatherData.temperature < 30) tempRange = "🌧️ Cool";
  else if (weatherData.temperature < 40) tempRange = "☁️ Warm";
  else tempRange = "🔥 Hot";

  console.log(`📊 Temperature Range: ${tempRange}`);
}

// Show error message
function showError(message) {
  country.textContent = "City not found";
  temp.textContent = "N/A";
  weatherDescription.textContent = message;
  humidityElement.textContent = "N/A";
  windSpeedElement.textContent = "N/A";
  weatherIcon.src = "https://cdn-icons-png.flaticon.com/512/414/414927.png"; // Default cloud icon
}

// Search weather by region
async function searchWeather() {
  const region = Input.value.trim();
  console.log("🔍 Searching for region:", region);

  if (!region) {
    alert("Please enter a city or region name");
    return;
  }

  // Show loading state
  country.textContent = "Loading...";
  temp.textContent = "...";
  weatherDescription.textContent = "Fetching weather data...";

  try {
    console.log("🚀 Starting weather fetch...");
    const weatherData = await fetchWeatherData(region);
    console.log("✅ Weather data fetched successfully:", weatherData);
    updateWeatherUI(weatherData);
  } catch (error) {
    console.error("❌ Error in searchWeather:", error);
    if (error.message.includes("404")) {
      showError("City not found. Please check the spelling and try again.");
    } else {
      showError("Unable to fetch weather data. Please try again later.");
    }
  }
}

// Event listeners
Button.addEventListener("click", searchWeather);

// Allow search on Enter key press
Input.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    searchWeather();
  }
});

// Initialize with default city (New York)
window.addEventListener("load", () => {
  console.log("🌍 Weather app loaded successfully!");
  console.log("📝 Elements found:", {
    button: Button,
    input: Input,
    country: country,
    temp: temp,
    weatherIcon: weatherIcon,
    weatherDescription: weatherDescription,
    humidityElement: humidityElement,
    windSpeedElement: windSpeedElement,
  });

  Input.value = "New York";
  searchWeather();
});

// Test function - you can call this in console: testWeatherApp()
window.testWeatherApp = function () {
  console.log("🧪 Testing weather app...");
  console.log("API Key:", API_KEY);
  console.log("Base URL:", BASE_URL);
  console.log("Input value:", Input.value);

  // Test with a simple city
  Input.value = "London";
  searchWeather();
};
