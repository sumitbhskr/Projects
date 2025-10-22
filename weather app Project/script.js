const forecastDays = data.forecast?.forecastday;
if (!forecastDays) {
    forecastOutput.innerHTML = "Forecast data not available.";
} else {
    forecastDays.slice(0, days).forEach(day => {
        const date = day.date;
        const temp = day.day.avgtemp_c;
        const cond = day.day.condition.text;
        const icon = "https:" + day.day.condition.icon;
        forecastOutput.innerHTML += `
          <div class="forecast-card">
            <div>${date}</div>
            <div>${temp}°C</div>
            <div>${cond} <img src="${icon}" alt="${cond}" width="32"></div>
          </div>
        `;
    });
}
