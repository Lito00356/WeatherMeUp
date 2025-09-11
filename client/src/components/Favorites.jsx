import { useQuery } from "@tanstack/react-query";
import fetchWeather from "../queries/fetchdata";

export function FavoriteWeather({ city }) {
  const { data, error, isLoading } = useQuery({
    queryKey: ["weather", city],
    queryFn: () => fetchWeather(city),
    enabled: !!city,
  });

  if (isLoading) return <div>Loading {city}...</div>;
  if (error) return <div>Error loading {city}!</div>;
  if (!data) return null;

  return (
    <div>
      <h3>{data.location.name}</h3>
      <p>
        {data.current.temp_c}°C, {data.current.condition.text}
      </p>
      <img src={data.current.condition.icon} alt={data.current.condition.text} />
    </div>
  );
}
