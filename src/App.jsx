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
    try {
      setLoading(true);
      setError("");
      if (!city.trim()) {
        setError("Please enter a valid city name");
        return;
      }
      const data = await getWeather(city);

      // avoid duplicates
      const alreadyExists = weatherList.find(
        (item) => item.name.toLowerCase() === data.name.toLowerCase(),
      );

      if (alreadyExists) {
        setError("City already added");
        return;
      }

      setWeatherList((prev) => [...prev, data]);
    } catch (err) {
      if (err.message.includes("Failed")) {
        setError("Weather service is temporarily unavailable. Try again.");
      } else {
        setError(err.message);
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
            Search a city to view weather data 🌍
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
