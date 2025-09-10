import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";

async function fetchWeather(city) {
  const response = await fetch(`http://localhost:5001/api/weather?city=${city}`);
  if (!response.ok) throw new Error("Failed to fetch weather");
  return response.json();
}

export default function Weather() {
  const [city, setCity] = useState("London");
  const { data, error, isLoading } = useQuery({
    queryKey: ["weather", city],
    queryFn: () => fetchWeather(city),
    enabled: !!city,
  });

  return (
    <div>
      <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" />
      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && (
        <div>
          <h2>{data.location.name}</h2>
          <p>
            {data.current.temp_c}°C, {data.current.condition.text}
          </p>
          <img src={data.current.condition.icon} alt={data.current.condition.text} />
        </div>
      )}
    </div>
  );
}
