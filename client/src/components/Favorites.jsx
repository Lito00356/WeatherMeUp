import { useQuery } from "@tanstack/react-query";
import fetchWeather from "../queries/fetchdata";
import WeatherCard from "./WeatherCard";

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
      <WeatherCard />
    </div>
  );
}
