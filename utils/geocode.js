const request = require("postman-request");

const geocode = ( address, callback ) => {

  const url = `https://api.mapbox.com/search/geocode/v6/forward?q=${encodeURIComponent(address)}&limit=1&access_token=pk.eyJ1IjoiYWRyaWFuZmlzaCIsImEiOiJjbWViaTJqaHcxYXhoMmtyM2hlNHZiMTZ6In0.mci5fZLXGTsE_fxADjacDg`;
  request({ url, json: true }, (error, { body }) => {

    if (error) {
      callback("Unable to connect to geocoding service");
    } else if (body.error_code) {
      callback(`MapBox Error: ${body.message}`);
    } else if (body.features.length === 0) {
      callback(`No match for ${address} from MapBox`);
    } else {
      const data = {
        address: body.features[0].properties.full_address,
        latitude: body.features[0].properties.coordinates.latitude,
        longitude: body.features[0].properties.coordinates.longitude,
      };
      callback(undefined, data);
    }
  });
};

module.exports = geocode;
