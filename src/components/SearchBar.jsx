import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city.trim()) return;

    onSearch(city);
    setCity("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 justify-center"
    >
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name..."
        className="px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 w-72 outline-none"
      />

      <button className="px-6 py-3 cursor-pointer bg-blue-600 hover:bg-blue-700 rounded-lg font-medium">
        Search
      </button>
    </form>
  );
}
