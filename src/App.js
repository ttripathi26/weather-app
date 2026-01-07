import { useState } from "react";
import "./App.css";

function App() {
  // -------------------------------------------------------------- city ke liye state  ----------------------------------------------------------------------------------
  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
  const [city, setCity] = useState("");
  const [weather, setweather] = useState("null");
  const [loading, setLoading] = useState("false");
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [theme, setTheme] = useState("light");
  // useState -> starting mein city empty
  // city -> Current value
  // setCity -> value change karne ke liye

  // -------------------------------------------------------------- Button click Function -------------------------------------------------------------------------------

  function toggleTheme() {
    console.log("Theme toggled");
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  async function handleSearch() {
    // Button dabate hi chalega
    if (city === "") {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setHasSearched(true);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setweather(data);
    } catch (err) {
      setError(err.message);
      setweather(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container">
      <div className={`app-container ${theme}`}>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
        <div className="weather-card">
          {/* -------------------------------------------------------------------  Input field -------------------------------------------------------------------------------- */}
          <h1>Weather App</h1>
          <input
            type="text"
            placeholder="Enter city name"
            value={city} // input ka text state se control hota hai
            // disabled={loading}
            onChange={(e) => setCity(e.target.value)} // e.target.value -> User jo type krta hai
            // woh value -> city state mein chali jati hai
            onKeyDown={(e) => {
              // onKeyDown Har key press pe trigger hota hai
              if (e.key === "Enter") {
                // e.key === "Enter" Check karta hai Enter key dabayi ya nahi
                handleSearch();
              }
            }}
          />
          <br />
          <br />
          {/* -------------------------------------------------------------------2️⃣ Button ---------------------------------------------------------------------------------- */}
          <button onClick={handleSearch}>Search</button>{" "}
          {/*onClick={handleSearch} Button press → function call */}
          <br />
          <br />
          {/* Loading */}
          {loading && hasSearched && <p>Loading...</p>}
          {/* Error */}
          {error && <p className="error">{error}</p>}
          {/* Weather Data */}
          {weather && weather.main && (
            <div>
              <h2>{weather.name}</h2>
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather icon"
              />
              <p>Temperature: {weather.main.temp}°C</p>
              <p>Condition: {weather.weather[0].main}</p>
            </div>
          )}
        </div>
      </div>
      <footer className="footer">
      © {new Date().getFullYear()} Tanmay. All rights reserved.
      </footer>  
    </div>
    
  );
}

export default App;
