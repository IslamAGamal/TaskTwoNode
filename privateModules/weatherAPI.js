const request = require("request");

const weather = (latitude, longitude, callback) => {
  const url =
    "https://api.weatherapi.com/v1/current.json?key=29461b4f007443248b9205806262606&q=" +
    latitude +
    "," +
    longitude;

  request({ url, json: true }, (error, response) => {
    if (error) {
      callback("Failed To Connect Server", undefined);
    } else if (response.body.error) {
      callback(response.body.error.message, undefined);
    } else {
      callback(
        "There is no Error, Congratulations! Weather is loaded for ",
        response.body.location.name +
          " it is : " +
          response.body.current.condition.text +
          "and temp is : " +
          response.body.current.temp_c,
      );
    }
  });
};

module.exports = weather;
