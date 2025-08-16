const weatherForm = document.querySelector("form");
const addressEl = document.querySelector("#address");
const forecastEl = document.querySelector("#forecast");

weatherForm.addEventListener("submit", e => {

  e.preventDefault();

  const params = new URLSearchParams(new FormData(e.target));

  addressEl.textContent = "Loading...";
  forecastEl.textContent = "";

  const url = `/weather?${params}`;
  fetch(url)
  .then(r => {

    if (r.ok) {
      return r.json();
    }

    throw new Error('Network response was not ok.');
  })
  .then(data => {

    if (data.error) {
      addressEl.textContent = data.error;
    } else {
      addressEl.textContent = data.address;
      forecastEl.textContent = `Temperature: ${data.temp}°C, Feels Like: ${data.feelslike}°C`;
    }
  })
  .catch(err => console.error(err));
});
