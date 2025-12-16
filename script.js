const apiKey = "43d7fa36e123576e499c09b322b173a2";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

// THEME TOGGLE
const themeBtn = document.querySelector(".toggle-theme");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("night-theme");
    document.body.classList.toggle("day-theme");

    themeBtn.textContent =
        document.body.classList.contains("night-theme") ? "☀️" : "🌙";
});

// MAIN WEATHER
async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status === 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
        return;
    }

    const data = await response.json();

    document.querySelector(".city").textContent = data.name;
    document.querySelector(".temp").textContent = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").textContent = data.main.humidity + "%";
    document.querySelector(".wind").textContent = data.wind.speed + " km/h";
    document.querySelector(".description").textContent = data.weather[0].description;

    // icon
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
}

// HOURLY FUNCTION
async function loadHourly(city) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    const hourlyList = document.querySelector(".hourly-list");
    hourlyList.innerHTML = ""; // reset

    const nextHours = data.list.slice(0, 8); // next 24h (3h step)

    nextHours.forEach(item => {
        const time = item.dt_txt.split(" ")[1].slice(0, 5);
        const temp = Math.round(item.main.temp);
        const desc = item.weather[0].description;
        const wind = item.wind.speed;
        const icon = item.weather[0].icon;

        const row = `
            <div class="hourly-item">
                <div class="hour-hour">${time}</div>
                <div class="hour-icon">
                    <img src="https://openweathermap.org/img/wn/${icon}.png">
                </div>
                <div class="hour-desc">${desc}</div>
                <div class="hour-temp">${temp}°C</div>
                <div class="hour-wind">${wind} km/h</div>
            </div>
        `;

        hourlyList.innerHTML += row;
    });
}

// BUTTON CLICK
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
    loadHourly(searchBox.value);
});

// ENTER KEY
searchBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value);
        loadHourly(searchBox.value);
    }
});
