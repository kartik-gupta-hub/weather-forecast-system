document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.container');
  const search = document.querySelector('.search-box button');
  const weatherBox = document.querySelector('.weather-box');
  const weatherDetails = document.querySelector('.weather-details');
  const error404 = document.querySelector('.not-found');

  search.addEventListener('click', () => {
    const APIKey = '8869ac5e5dd2712f2652ee56c9c296c8';
    const city = document.getElementById('city-input').value;

    if (city === '') return;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${APIKey}`)
      .then(response => response.json())
      .then(json => {
        if (json.cod === '404') {
          container.style.height = '280px';
          weatherBox.classList.remove('active');
          weatherDetails.classList.remove('active');
          error404.classList.add('active');
          return;
        }

        container.style.height = '360px';
        weatherBox.classList.add('active');
        weatherDetails.classList.add('active');
        error404.classList.remove('active');

        const image = document.querySelector('.weather-box img');
        const temperature = document.querySelector('.weather-box .temperature');
        const description = document.querySelector('.weather-box .description');
        const humidity = document.querySelector('.weather-details .humidity span');
        const wind = document.querySelector('.weather-details .wind span');
        const cityName = city.charAt(0).toUpperCase() + city.slice(1);
        const temp = parseInt(json.main.temp);
        const desc = json.weather[0].description;
        const hum = json.main.humidity;
        const windSpeed = parseInt(json.wind.speed);

        temperature.innerHTML = `${temp}<span>°C</span>`;
        description.innerHTML = `${desc}`;
        humidity.innerHTML = `${hum}%`;
        wind.innerHTML = `${windSpeed} Km/h`;

        // Weather Image
        switch (json.weather[0].main) {
          case 'Clear': image.src = 'images/clear-new.png'; break;
          case 'Rain': image.src = 'images/rain-new.png'; break;
          case 'Snow': image.src = 'images/snow-new.png'; break;
          case 'Clouds': image.src = 'images/cloud-new.png'; break;
          case 'Mist':
          case 'Haze': image.src = 'images/mist-new.png'; break;
          default: image.src = 'images/clear-new.png';
        }

        // Text to Speech (fixed repetition)
        if (speechSynthesis.speaking) {
          speechSynthesis.cancel(); // stop any previous speech
        }
        const weatherSpeech = `Currently in ${cityName}, it is ${temp} degrees Celsius with ${desc}. Humidity is ${hum} percent and wind speed is ${windSpeed} kilometers per hour.`;
        const utterance = new SpeechSynthesisUtterance(weatherSpeech);
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.volume = 1;
        utterance.lang = 'en-US';
        speechSynthesis.speak(utterance);
      });
  });
});
