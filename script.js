let key = "1d62f1bfa2ddba6d707a82d12f34e0f5";

btn.addEventListener("click", async () => {
  weatherResultBlock.innerHTML = "";
  let { lat, lon } = await urlTest();
  urlTest2(lat, lon);
  weatherUrl();
});

async function urlTest() {
  let geoUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${heroInput.value}&limit=1&appid=${key}`;

  let response = await fetch(geoUrl);
  let cities = await response.json();
  let city = {
    lon: cities[0].lon,
    lat: cities[0].lat,
  };
  return city;
}

async function urlTest2(lat, lon) {
  let forecastUrl = `http://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${key}&units=metric&lang=ru`;

  let forecastResponse = await fetch(forecastUrl);
  let forecastData = await forecastResponse.json();
  let {
    main: { feels_like, temp },
    wind: { speed },
  } = forecastData.list[0];

  // console.log(forecastData.list[0]);

  const html = `
              <div class="weather__card">
              <p class="weather__date">Дата: ${forecastData.list[0].dt_txt} </p>
              <p class="weather__temperature">Температура: ${forecastData.list[0].main.temp}</p>
              <p class="weather__cloudiness">Облачность: ${forecastData.list[0].weather[0].description} </p>
              <div class="weather__details">
              <p class="weather__rain">Дождь</p>
              <p class="weather__wind">Ветер: ${forecastData.list[0].wind.speed} </p>
              </div>
            </div>
  `;
  weatherResultBlock.insertAdjacentHTML("beforeend", html);
}

async function weatherUrl() {
  let newCitys = `https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=1&language=ru&format=json`;

  let newCityResponce = await fetch(newCitys);
  let newCity = await newCityResponce.json();
  let latitude = newCity.results[0].latitude;
  let longitude = newCity.results[0].longitude;

  let newWeather = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,wind_speed_10m_max&timezone=auto`;

  let newResponse = await fetch(newWeather);
  let weathers = await newResponse.json();

  console.log(latitude);
  console.log(longitude);
  console.log(weathers)
}
