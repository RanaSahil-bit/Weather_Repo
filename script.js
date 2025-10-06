async function getWeather() {
  try {
    const divRef = document.querySelector("#weather");
    const cityInputRef = document.querySelector("#cityname");
    const cityName = cityInputRef.value;

    const res = await axios.get(
      `https://p2pclouds.up.railway.app/v1/learn/weather?city=${encodeURIComponent(cityName)}`
    );

    divRef.innerHTML = `Feels like: ${res.data.current.feelslike_c} °C`;
  } catch (err) {
    console.error(err);
    alert("Something went wrong. Check your connection.");
  }
}
