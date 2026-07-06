const req = require("request");

const weather = require("./privateModules/weatherAPI");

const geoApi = require("./privateModules/geoAPI");

const country = process.argv[2];

geoApi(country, (error, data) => {
  console.log("ERROR => ", error);
  console.log("DATA => ", data);

  weather(data.latitude, data.longitude, (error, data) => {
    console.log("ERROR => ", error);
    console.log("DATA => ", data);
  });
});
