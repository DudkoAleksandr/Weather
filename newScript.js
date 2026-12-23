btn.addEventListener("click", async () => {
  weatherResultBlock.innerHTML = "";
  try {
    getWeather();
  } catch {
    console.log("ERROR");
  }
});

async function getWeather() {
  let paramsCity = {
    name: heroInput.value,
    count: 1,
    language: "ru",
    format: "json",
  };

  let urlCity = `https://geocoding-api.open-meteo.com/v1/search`;

  let city = await axios.get(urlCity, { params: paramsCity });

  let { name, latitude, longitude } = city.data.results[0];


  let paramsWeather = {
    latitude: latitude,
    longitude: longitude,
    daily: ["temperature_2m_max", "temperature_2m_min", "wind_speed_10m_max"],
    timezone: "auto",
  };

  let weather = await axios.get("https://api.open-meteo.com/v1/forecast", {
    params: paramsWeather,
  });

  const html = `
              <div class="weather__card">
              <p class="weather__date">Дата:  </p>
              <p class="weather__temperature">Температура: </p>
              <p class="weather__cloudiness">Облачность:  </p>
              <div class="weather__details">
              <p class="weather__rain">Дождь</p>
              <p class="weather__wind">Ветер:  </p>
              </div>
            </div>
  `;
  weatherResultBlock.insertAdjacentHTML("beforeend", html);


  for (let date of weather.data.daily.temperature_2m_max){
    
    // dateRender.innerHTML = date
    console.log(date)
  }
    console.log(
      weather.data.daily.temperature_2m_max[0],
      weather.data.daily.temperature_2m_min,
      weather.data.daily.wind_speed_10m_max,
    );
}
