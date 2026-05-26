const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export const getWeather = async (city) => {
  const res = await fetch(
    `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`,
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.message || "API_ERROR");
  }

  return data;
};
