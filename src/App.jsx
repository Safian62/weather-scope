import { useState } from "react";
import SearchBar from "./components/SearchBar";
import { getWeather } from "./services/weather";
import WeatherCard from "./components/WeatherCard";
import WeatherSkeleton from "./components/WeatherSkeleton";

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

      {loading && <WeatherSkeleton />}
      {error && <p className="text-center text-red-400 mt-6">{error}</p>}

      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

export default App;
