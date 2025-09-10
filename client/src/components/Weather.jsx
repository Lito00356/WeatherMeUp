import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import fetchWeather from "../queries/fetchdata";

export default function Weather() {
  const [city, setCity] = useState("London");
  const { data, error, isLoading } = useQuery({
    queryKey: ["weather", city],
    queryFn: () => fetchWeather(city),
    enabled: !!city,
  });

  const [tempDisplay, setTempDisplay] = useState(true);

  function setTemperatureDisplay() {
    if (!tempDisplay) {
      setTempDisplay(true);
      return;
    }
    setTempDisplay(false);
  }

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data) return <p>No data found.</p>;

  return (
    <div>
      <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" />
      <div>
        <h2>{data.location.name}</h2>
        <p>
          {tempDisplay ? `${data.current.temp_c}°C ` : `${data.current.temp_f}°F `}
          {data.current.condition.text}
        </p>
        <button onClick={setTemperatureDisplay}>Switch</button>
        <img src={data.current.condition.icon} alt={data.current.condition.text} />
      </div>
    </div>
  );
}
