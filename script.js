const searchBtn = document.getElementById('search');
const addCityBtn = document.getElementById('add-city');
const cityInput = document.getElementById('city');
const resultDiv = document.getElementById('weather-result');
const cityListDiv = document.getElementById('city-list');

// Store cities dynamically
let cities = [];

// Fetch weather data
async function fetchWeather(city) {
    if (!city) {
        resultDiv.innerHTML = "Please enter a city name.";
        return;
    }

    try {
        const cityName = city === 'Tuticorin' ? 'Thoothukudi' : city; // Handle "Tuticorin" as "Thoothukudi"
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=86244f3e9cf6eeb60887e848f1c72d12&units=metric`);
        const data = await response.json();

        console.log(data); // Debugging line

        if (data.cod === 200) {
            resultDiv.innerHTML = `
                <h3>${data.name}, ${data.sys.country}</h3>
                <p>Temperature: ${data.main.temp}°C</p>
                <p>Weather: ${data.weather[0].description}</p>
            `;
        } else {
            resultDiv.innerHTML = `City '${city}' not found!`;
        }
    } catch (error) {
        resultDiv.innerHTML = "Error fetching data.";
        console.error("Fetch error:", error);
    }
}

// Add city dynamically
function addCity(city) {
    if (city && !cities.includes(city)) {
        cities.push(city);
        renderCityList();
        fetchWeather(city);  // Fetch weather for the newly added city
    }
}

// Render city buttons dynamically
function renderCityList() {
    cityListDiv.innerHTML = '';
    cities.forEach(city => {
        const button = document.createElement('button');
        button.textContent = city;
        button.className = 'city-btn';
        button.addEventListener('click', () => fetchWeather(city));
        cityListDiv.appendChild(button);
    });
}

// Manual search
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    fetchWeather(city);
});

// Add city button
addCityBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        addCity(city);  // Add the city to the array and render it
        cityInput.value = '';  // Clear the input field
    }
});
