const request = require("postman-request");

const forecast = (latitude, longitude, callback) => {

  const url = `https://api.weatherstack.com/current?access_key=35f7b46590fc14bfd4cca4934a2d7eda&query=${latitude},${longitude}`;
  request({ url, json: true }, (error, { body }) => {

    if (error) {
      callback("Unable to connect to weather service");
    } else if (body.error) {
      callback(`WeatherStack Error: ${body.error.info}`);
    } else {
      const data = {
        description: body.current.weather_descriptions[0],
        temp: body.current.temperature,
        feelslike: body.current.feelslike,
      };

      callback(undefined, data);
    }
  });
};

module.exports = forecast;
