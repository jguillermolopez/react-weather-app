import React, { useState } from "react";

function SearchBar({ fetchWeather }) {
  const [city, setCity] = useState("Los Angeles");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
      setCity("");
    }
  };

  return (
    <form className="flex" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 p-2 border border-gray-300 rounded-l-lg outline-none border-r-0"
      />
      <button
        className="bg-blue-500 border cursor-pointer p-2 hover:bg-blue-600 rounded-r-lg"
        type="submit"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
1;
