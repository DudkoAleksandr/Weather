let key = "1d62f1bfa2ddba6d707a82d12f34e0f54";

btn.addEventListener("click", async () => {
  weatherResultBlock.innerHTML = "";
  try {
    let { lat, lon } = await urlTest();
    urlTest2(lat, lon);
    weatherUrl();
  } catch {
    console.log("ERROR");
  }
});

async function urlTest() {
  let geoUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${heroInput.value}&limit=1&appid=${key}`;

  try {
    let response = await fetch(geoUrl);
    let cities = await response.json();
    let city = {
      lon: cities[0].lon,
      lat: cities[0].lat,
    };
    return city;
  } catch {
    console.log("error2");
  }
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
              <p class="weather__temperature">Температура: ${temp}</p>
              <p class="weather__cloudiness">Облачность: ${forecastData.list[0].weather[0].description} </p>
              <div class="weather__details">
              <p class="weather__rain">Дождь</p>
              <p class="weather__wind">Ветер: ${speed} </p>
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

  let parametrs = {
    latitude: latitude,
    longitude: longitude,
    daily: ["temperature_2m_max", "temperature_2m_min", "wind_speed_10m_max"],
    timezone: "auto",
  };

  let newWeather = await axios.get(`https://api.open-meteo.com/v1/forecast`, {
    params: parametrs,
  });

  console.log(newWeather);
}

const btnTest = document.querySelector(".btn__test");

btnTest.addEventListener("click", async () => {
  // const params = {
  //   latitude: 52.52,
  //   longitude: 13.41,
  //   hourly: "temperature_2m",
  // };

  // let link = await axios.get(
  //   "https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=1&language=ru&format=json",
  // );

  let obj = {
    name: "Berlin",
    count: 1,
    language: "ru",
    format: "json",
  };

  let url = `https://geocoding-api.open-meteo.com/v1/search`;

  let result = await axios.get(url, { params: obj });

  console.log(result);
});
