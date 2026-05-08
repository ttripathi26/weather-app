import { useState } from "react";
import { motion } from "framer-motion";

import "./App.css";

import mountains from "./assets/mountains.jpg";
import cloud from "./assets/cloud.png";

import sunny from "./assets/sunny.png";
import cloudy from "./assets/cloudy.png";
import rain from "./assets/rain.png";
import snow from "./assets/snow.png";

function App() {

  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ================= SEARCH FUNCTION =================

  async function handleSearch() {

    if(city.trim() === ""){
      setError("Please enter a city");
      return;
    }

    setLoading(true);
    setError("");

    try{

      // CURRENT WEATHER

      const currentResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      const currentData = await currentResponse.json();

      if(currentData.cod !== 200){
        throw new Error(currentData.message);
      }

      // FORECAST

      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
      );

      const forecastData = await forecastResponse.json();

      setWeather({
        current: currentData,
        forecast: forecastData.list || []
      });

    }
    catch(err){

      setError(
        err.message || "Something went wrong"
      );

      setWeather(null);

    }
    finally{

      setLoading(false);

    }
  }

  // ================= WEATHER CONDITION =================

  const weatherCondition =
    weather?.current?.weather?.[0]?.main?.toLowerCase() || "";

  // ================= WEATHER THEMES =================

  let bgClass = "sunny";

  if(weatherCondition.includes("cloud")){
    bgClass = "cloudy";
  }
  else if(
    weatherCondition.includes("rain") ||
    weatherCondition.includes("drizzle")
  ){
    bgClass = "rain";
  }
  else if(weatherCondition.includes("clear")){
    bgClass = "sunny";
  }

  // ================= WEATHER IMAGES =================

  let weatherImage = sunny;

  if(weatherCondition.includes("cloud")){
    weatherImage = cloudy;
  }
  else if(
    weatherCondition.includes("rain") ||
    weatherCondition.includes("drizzle")
  ){
    weatherImage = rain;
  }
  else if(weatherCondition.includes("snow")){
    weatherImage = snow;
  }

  // ================= RETURN =================

  return (

    <div className={`app-container ${bgClass}`}>

      {/* MOUNTAINS */}

      <img
        src={mountains}
        className="mountains"
        alt=""
      />

      {/* CLOUDS */}

      <img
        className="cloud cloud1"
        src={cloud}
        alt=""
      />

      <img
        className="cloud cloud2"
        src={cloud}
        alt=""
      />

      <img
        className="cloud cloud3"
        src={cloud}
        alt=""
      />

      {/* MAIN CARD */}

      <motion.div
        className="weather-card"

        initial={{
          opacity:0,
          y:40
        }}

        animate={{
          opacity:1,
          y:0
        }}

        transition={{
          duration:0.8
        }}
      >

        {/* TITLE */}

        <div className="weather-title">

          <h1>
            WEATHER APP
          </h1>

          <p>
            Real-time weather information for any location
          </p>

        </div>

        {/* SEARCH */}

        <div className="search-box">

          <input
            autoFocus

            type="text"

            placeholder="Search city..."

            value={city}

            onChange={(e)=>
              setCity(e.target.value)
            }

            onKeyDown={(e)=>{
              if(e.key === "Enter"){
                handleSearch();
              }
            }}
          />

          <button onClick={handleSearch}>
            🔍
          </button>

        </div>

        {/* LOADING */}

        {loading && (
          <p className="loading">
            Loading...
          </p>
        )}

        {/* ERROR */}

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        {/* WEATHER */}

        {weather && weather.current && (

          <>

            <div className="weather-content">

              {/* LEFT */}

              <div className="weather-left">

                <h2>
                  {Math.round(
                    weather.current.main.temp
                  )}°C
                </h2>

                <h3>
                  {weather.current.weather[0].main}
                </h3>

                <p>
                  {weather.current.name},
                  {" "}
                  {weather.current.sys.country}
                </p>

              </div>

              {/* CENTER */}

              <div className="weather-center">

                <img
                  src={weatherImage}
                  alt=""
                />

              </div>

              {/* RIGHT */}

              <div className="weather-right">

                <div className="info-box">

                  <span>
                    Feels Like
                  </span>

                  <span>
                    {Math.round(
                      weather.current.main.feels_like
                    )}°C
                  </span>

                </div>

                <div className="info-box">

                  <span>
                    Humidity
                  </span>

                  <span>
                    {weather.current.main.humidity}%
                  </span>

                </div>

                <div className="info-box">

                  <span>
                    Wind
                  </span>

                  <span>
                    {Math.round(
                      weather.current.wind.speed * 3.6
                    )} km/h
                  </span>

                </div>

                <div className="info-box">

                  <span>
                    Pressure
                  </span>

                  <span>
                    {weather.current.main.pressure} hPa
                  </span>

                </div>

                <div className="info-box">

                  <span>
                    Sunrise
                  </span>

                  <span>
                    {new Date(
                      weather.current.sys.sunrise * 1000
                    ).toLocaleTimeString()}
                  </span>

                </div>

                <div className="info-box">

                  <span>
                    Sunset
                  </span>

                  <span>
                    {new Date(
                      weather.current.sys.sunset * 1000
                    ).toLocaleTimeString()}
                  </span>

                </div>

              </div>

            </div>

            {/* FORECAST */}

            <div className="forecast">

              {weather.forecast
                .filter((item,index)=> index % 8 === 0)
                .slice(0,5)
                .map((item,index)=>(

                <motion.div
                  className="forecast-card"
                  key={index}

                  whileHover={{
                    y:-6
                  }}
                >

                  <h4>

                    {new Date(item.dt_txt)
                      .toLocaleDateString(
                        "en-US",
                        {
                          weekday:"short"
                        }
                      )}

                  </h4>

                  <img
                    src={weatherImage}
                    alt=""
                  />

                  <p>

                    {Math.round(item.main.temp_max)}°
                    {" / "}
                    {Math.round(item.main.temp_min)}°

                  </p>

                </motion.div>

              ))}

            </div>

          </>

        )}

      </motion.div>

    </div>
  );
}

export default App;