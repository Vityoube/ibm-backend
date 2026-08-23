const http = require("http")

function fetchCountries() {
    return new Promise(function(resolve, reject) {
        const API_URL = "http://localhost:4000/countries";
        let req = http.get(API_URL, function(res) {
            let data = "";

            // A chunk of data has been received.
            res.on("data", function(chunk) {
                data += chunk;
            });

            // The whole response has been received.
            res.on("end", function() {
                countriesData = JSON.parse(data);
                console.log("Countries returned", countriesData?.length);
                resolve(countriesData);
            });
        });

        // Handle errors in the request
        req.on("error", function(error) {
            reject(error);
        });

        req.end();
    });

}

module.exports = { fetchCountries };