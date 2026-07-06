const request = require("request");

const GeoCode = (address, callback) => {
  const geoCodeURL =
    "https://api.mapbox.com/geocoding/v5/mapbox.places/" +
    address +
    ".json?access_token=pk.eyJIjoiaXNsYW0yODQiLCJhIjoiY2wwamEzNmFhMGFtNTNkb3pqaXk4bXNnYSJ9.qYlrWIqo41gXgNNc4h8yIw";

  request({ url: geoCodeURL, json: true }, (error, response) => {
    if (error) {
      callback("Failed To Connect The Server", undefined);
    } else if (response.body.message) {
      callback(response.body.message, undefined);
    } else if (response.body.features.length === 0) {
      callback("Failed To Load Location Features", undefined);
    } else {
      callback(
        "There is no Error, Congratulations! Latitude & Longitude are loaded",
        {
          longitude: response.body.features[0].center[0],
          latitude: response.body.features[0].center[1],
        },
      );
    }
  });
};

module.exports = GeoCode;
