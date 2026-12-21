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

  console.log(name, latitude, longitude);

  let paramsWeather = {
    latitude: latitude,
    longitude: longitude,
    daily: ["temperature_2m_max", "temperature_2m_min", "wind_speed_10m_max"],
    timezone: "auto",
  };

  let weather = await axios.get("https://api.open-meteo.com/v1/forecast", {
    params: paramsWeather,
  });
  console.log(weather);
}
