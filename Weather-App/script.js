const btn = document.getElementById("searchBtn");

btn.addEventListener("click", () => {
    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    getWeather(city);
});

async function getWeather(city) {
    try {
        const response = await axios.get(
            `https://api.weatherapi.com/v1/current.json?key=25175e31b7074cfc895204529222906&q=${city}&aqi=yes`
        );

        const data = response.data;

        // Weather Data Show
        document.getElementById("temp").innerHTML =
            data.current.temp_c + "°C";

        document.getElementById("cityName").innerHTML =
            data.location.name + ", " + data.location.country;

        document.getElementById("humidity").innerHTML =
            data.current.humidity + "%";

        document.getElementById("wind").innerHTML =
            data.current.wind_kph + " km/h";

        document.getElementById("icon").src =
            "https:" + data.current.condition.icon;

    } catch (error) {
        alert("City Not Found");
        console.error(error);
    }
}