// DOM Elements
const temperatureField = document.querySelector(".temp");
const locationField = document.querySelector(".time_location p");
const datetimeField = document.querySelector(".time_location span");
const conditionField = document.querySelector(".condition p");
const iconField = document.querySelector(".weather_icon");
const searchField = document.querySelector(".search_field");
const form = document.querySelector("form");
const humidityField = document.querySelector(".humidity");
const windField = document.querySelector(".wind");
const feelslikeField = document.querySelector(".feelslike");
const unitToggle = document.querySelector(".unit_toggle");
const unitSpan = document.querySelector(".unit");

// Default values
let target = "Lucknow";
let currentUnit = "C";

// Fetch Weather
const fetchResults = async (targetLocation) => {
  try {
    // Show loading
    temperatureField.innerText = "⏳";
    conditionField.innerText = "Loading...";

    // ✅ Fixed URL with CORS proxy
    let url = `https://api.weatherapi.com/v1/current.json?key=e6a8a1e897b8433a800105344252809&q=${targetLocation}&aqi=no`;
    let corsProxy = "https://api.allorigins.win/raw?url=";
    let fullUrl = corsProxy + encodeURIComponent(url);

    const res = await fetch(fullUrl);
    if (!res.ok) throw new Error(`Location not found (Status: ${res.status})`);

    const data = await res.json();

    // Extract Data
    let locationName = data.location.name;
    let time = data.location.localtime;
    let tempC = data.current.temp_c;
    let tempF = data.current.temp_f;
    let condition = data.current.condition.text;
    let icon = data.current.condition.icon;
    let humidity = data.current.humidity;
    let wind = data.current.wind_kph;
    let feelslikeC = data.current.feelslike_c;
    let feelslikeF = data.current.feelslike_f;

    // Update UI
    updateDetails(
      currentUnit === "C" ? tempC : tempF,
      locationName,
      time,
      condition,
      icon,
      humidity,
      wind,
      currentUnit === "C" ? feelslikeC : feelslikeF
    );
  } catch (error) {
    alert("❌ " + error.message);
    temperatureField.innerText = "N/A";
    conditionField.innerText = "Error fetching data";
  }
};

// Update Weather Details
function updateDetails(temp, locationName, time, condition, icon, humidity, wind, feelslike) {
  let splitDate = time.split(" ")[0];
  let splitTime = time.split(" ")[1];
  let currentDay = getDayName(new Date(splitDate).getDay());

  temperatureField.innerText = temp;
  locationField.innerText = locationName;
  datetimeField.innerText = `${splitDate} - ${currentDay} ${splitTime}`;
  conditionField.innerText = condition;
  iconField.src = "https:" + icon;

  humidityField.innerText = humidity;
  windField.innerText = wind;
  feelslikeField.innerText = feelslike;
}

// Search Location
function searchLocation(event) {
  event.preventDefault();
  target = searchField.value;
  fetchResults(target);
  searchField.value = "";
}
form.addEventListener("submit", searchLocation);

// Get Day Name
function getDayName(number) {
  return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][number];
}

// Unit Toggle
unitToggle.addEventListener("click", () => {
  currentUnit = currentUnit === "C" ? "F" : "C";
  unitSpan.innerText = currentUnit === "C" ? "°C" : "°F";
  unitToggle.innerText = currentUnit === "C" ? "Switch to °F" : "Switch to °C";
  fetchResults(target);
});

// Initial Fetch
fetchResults(target);
