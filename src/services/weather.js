const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export const getWeather = async (city) => {
  if (!city) throw new Error("City is required");

  const res = await fetch(
    `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`,
  );

  if (!res.ok) {
    throw new Error("Failed to fetch weather data");
  }

  return res.json();
};
