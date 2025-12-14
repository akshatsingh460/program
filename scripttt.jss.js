const apiKey = 'ab42e6fb478a2f07488a3892c6dbd20c'; // Replace with your OpenWeatherMap API key

async function getWeather() {
  const city = document.getElementById('cityInput').value;
  if (!city) return;

  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== "200") {
      alert("City not found!");
      return;
    }

    const forecastElement = document.getElementById('forecast');
    forecastElement.innerHTML = "";

    const filtered = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    filtered.slice(0, 5).forEach(day => {
      const date = new Date(day.dt_txt);
      const dayName = date.toLocaleDateString("en-US", { weekday: 'short' });
      const icon = `https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;
      const temp = `${Math.round(day.main.temp)}°C`;
      const desc = day.weather[0].description;

      const card = document.createElement('div');
      card.className = "card";
      card.innerHTML = `
        <h3>${dayName}</h3>
        <img src="${icon}" alt="${desc}" />
        <p>${desc}</p>
        <p><strong>${temp}</strong></p>
      `;

      forecastElement.appendChild(card);
    });
  } catch (error) {
    alert("Error fetching weather data.");
    console.error(error);
  }
}
