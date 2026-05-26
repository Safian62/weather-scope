import { useState } from "react";
import SearchBar from "./components/SearchBar";
import { getWeather } from "./services/weather";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (city) => {
    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const data = await getWeather(city);
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-3xl font-bold text-center mb-6">WeatherScope 🌤️</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p className="text-center mt-6">Loading weather...</p>}

      {error && <p className="text-center text-red-400 mt-6">{error}</p>}

      {weather && (
        <div className="mt-8 text-center">
          <h2 className="text-2xl font-bold">{weather.name}</h2>
          <p className="text-xl">{weather.main.temp}°C</p>
          <p className="text-slate-300">{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
