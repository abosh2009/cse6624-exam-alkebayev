// CSE6624 | Abilkhair Alkebayev | 93 | niche-2

const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=43.24&longitude=76.89" +
  "&current=temperature_2m,wind_speed_10m,precipitation&timezone=Asia%2FAlmaty";

function runAdvice(temp, rain) {
  if (rain > 0) return "Wet outside: run club moves to the treadmills.";
  if (temp < -10) return "Very cold: run indoors today.";
  if (temp < 5) return "Cold: hat and gloves, short warm-up indoors first.";
  return "Good running weather. See you at the gate!";
}

function showWeather(data, sourceText) {
  const box = document.getElementById("fcWeatherBox");
  const temp = data.current.temperature_2m;
  const wind = data.current.wind_speed_10m;
  const rain = data.current.precipitation;

  box.innerHTML = "";
  const line = document.createElement("p");
  line.className = "fs-4 mb-1";
  line.textContent = temp + " °C · wind " + wind + " km/h · rain " + rain + " mm";

  const advice = document.createElement("p");
  advice.className = "mb-1 fw-semibold";
  advice.textContent = runAdvice(temp, rain);

  const source = document.createElement("p");
  source.className = "small text-body-secondary mb-0";
  source.textContent = sourceText;

  box.append(line, advice, source);
}

// try the API, if it fails use the local json
async function loadWeather() {
  const box = document.getElementById("fcWeatherBox");
  if (!box) return;
  try {
    const res = await fetch(WEATHER_URL);
    if (!res.ok) throw new Error("HTTP " + res.status);
    showWeather(await res.json(), "Live data from Open-Meteo API");
  } catch (apiErr) {
    console.warn("Weather API failed, trying local JSON", apiErr);
    try {
      const res = await fetch("data/weather-fallback.json");
      showWeather(await res.json(), "API unavailable: showing saved sample data (local JSON)");
    } catch (fileErr) {
      box.textContent = "Weather is unavailable right now. Check again later.";
    }
  }
}

loadWeather();
