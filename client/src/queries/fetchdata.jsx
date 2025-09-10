export default async function fetchWeather(city) {
  const response = await fetch(`http://localhost:5001/api/weather?city=${city}`);
  if (!response.ok) throw new Error("Failed to fetch weather");
  return response.json();
}
