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
  );
}

export default App;
