import express from "express";
import axios from "axios";

const app = express();
const port = 3002;

app.use(express.static("public"));

app.use(express.urlencoded({ extended: true }));
const apiKey = "596daf209a9ef1da867e13388642d368";
const apiUrl_geoCoder ="http://api.openweathermap.org/geo/1.0/direct?"

const apiWeather = "https://api.openweathermap.org/data/2.5/weather?";

const config = {
    headers: {'appid': `${apiKey}`}
}

app.get("/", async (req, res) => {
    const locationQuery = req.query.location;
    res.render("index.ejs", {location : locationQuery, hassearched:false});
  
});


app.post("/", async (req, res) => {
    const locationQuery = req.body.location;
        try {
    const Georesponse = await axios.get(apiUrl_geoCoder,
        {params: {
        q: locationQuery,
        appid: apiKey,
        }}
    );
    // note it can return different objects, now only 1-no limit is defined
    const lat = Georesponse.data[0].lat;
    const lon = Georesponse.data[0].lon;

    // response for getting the actual data weather
    const DataResponse = await axios.get(apiWeather,
        {params: {
        lat: lat,
        lon:lon,
        appid: apiKey,
        units:"metric"
        }}
    );
    console.log(DataResponse.data.wind.speed);
    res.render("index.ejs", {hassearched:true, 
            location:locationQuery,
            responseData:DataResponse
        });
    }
    catch(error){
        console.log(error.response.data);
        res.status(500);
    }

   
});

// app.post("/", async (req, res) => {
//     const locationsearched= req.body.location;
//      try {
//     const response = await axios.get(apiUrl,
//         {params: {
//         access_key: apiKey,
//         query: locationsearched
//         }}
//     );
//     console.log(response.data.location.name);
//     res.render("index.ejs", {hassearched:true, 
//             location:response.data.location.name,
//             data:response.data
            
//         });
//     }
//     catch(error){
//         console.log(error.response.data);
//         res.status(500);
//     }


// });


app.listen(port, () => {
  console.log(`Server running in port ${port}`);
});
