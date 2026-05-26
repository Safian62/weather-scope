import { useState } from "react";
import SearchBar from "./components/SearchBar";
import { getWeather } from "./services/weather";
import WeatherCard from "./components/WeatherCard";
import WeatherSkeleton from "./components/WeatherSkeleton";
import WeatherChart from "./components/WeatherChart";

function App() {
  const [weatherList, setWeatherList] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (city) => {
    const cleanedCity = city.trim().toLowerCase();

    setError("");

    if (!cleanedCity) {
      setError("Please enter a city name");
      return;
    }

    if (!/^[a-zA-Z\s]+$/.test(cleanedCity)) {
      setError("Please enter a valid city name (letters only)");
      return;
    }

    const alreadyExists = weatherList.find(
      (item) => item.name.toLowerCase() === cleanedCity,
    );

    if (alreadyExists) {
      setError("City already added");
      return;
    }

    try {
      setLoading(true);

      const data = await getWeather(cleanedCity);

      if (!data || !data.name) {
        setError("Invalid city data received");
        return;
      }

      setWeatherList((prev) => [...prev, data]);
    } catch (err) {
      const msg = err?.message?.toLowerCase();

      if (msg.includes("city not found")) {
        setError("City not found. Please try a valid city name.");
      } else if (msg.includes("invalid api key")) {
        setError("API key issue. Please check configuration.");
      } else if (msg.includes("network") || msg.includes("fetch")) {
        setError("Network error. Please check your internet.");
      } else {
        setError("Something went wrong. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">WeatherScope 🌤️</h1>

        <SearchBar onSearch={handleSearch} />

        {loading && <WeatherSkeleton />}
        {error && <p className="text-center text-red-400 mt-6">{error}</p>}
        {weatherList.length === 0 && !loading && !error && (
          <div className="text-center text-slate-400 mt-10">
            Search a city to view live weather and compare multiple locations
            🌍{" "}
          </div>
        )}
        {weatherList.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
            {weatherList.map((weather, index) => (
              <WeatherCard key={index} data={weather} />
            ))}
          </div>
        )}
        {weatherList.length > 0 && (
          <div className="text-center mt-4">
            <button
              onClick={() => setWeatherList([])}
              className="px-4 cursor-pointer py-2 bg-red-600 hover:bg-red-700 rounded-lg"
            >
              Clear All
            </button>
          </div>
        )}
        {weatherList.length > 1 && <WeatherChart data={weatherList} />}
      </div>
    </div>
  );
}

export default App;
