let key = "1d62f1bfa2ddba6d707a82d12f34e0f5";

btn.addEventListener("click", async () => {
  weatherResultBlock.innerHTML = "";
  try {
    let { lat, lon } = await getCords();
    urlTest2(lat, lon);
    
  } catch {
    console.log("ERROR");
  }
});

async function getCords() {

  let paramsCity = {
    q: heroInput.value,
    limit: 1,
    appid: key,
  };

  let cityUrl = `http://api.openweathermap.org/geo/1.0/direct`;

  let geoUrl = await axios.get(cityUrl, {params: paramsCity});

  let latLon = {
    lat: geoUrl.data[0].lat,
    lon: geoUrl.data[0].lon,
  }
  return latLon
}

async function urlTest2(lat, lon) {
  let forecastParam = {
    lat: lat,
    lon: lon,
    appid: key,
    units: 'metric',
    lang: 'ru',
  }
  let forecastLink = `http://api.openweathermap.org/data/2.5/forecast`;

  let forecast = await axios.get(forecastLink, {params: forecastParam})


  for(let i = 0; i < forecast.data.list.length; i++){
    let weatherResult = {
      data: forecast.data.list[i].dt_txt,
      temp: forecast.data.list[i].main.temp_max,
      wind: forecast.data.list[i].wind.speed,
    }
  console.log(weatherResult);
  }

  // let forecastResponse = await fetch(forecastUrl);
  // let forecastData = await forecastResponse.json();
  // let {
  //   main: { feels_like, temp },
  //   wind: { speed },
  // } = forecastData.list[0];

  // console.log(forecastData.list[0]);

  // const html = `
  //             <div class="weather__card">
  //             <p class="weather__date">Дата: ${forecastData.list[0].dt_txt} </p>
  //             <p class="weather__temperature">Температура: ${temp}</p>
  //             <p class="weather__cloudiness">Облачность: ${forecastData.list[0].weather[0].description} </p>
  //             <div class="weather__details">
  //             <p class="weather__rain">Дождь</p>
  //             <p class="weather__wind">Ветер: ${speed} </p>
  //             </div>
  //           </div>
  // `;
  // weatherResultBlock.insertAdjacentHTML("beforeend", html);
}

