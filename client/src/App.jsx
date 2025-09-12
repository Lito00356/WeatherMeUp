import { useEffect, useState } from "react";
import WeatherCard from "./components/WeatherCard";
import Search from "./components/Search";

function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  return [favorites, setFavorites];
}

export default function App() {
  const [city, setCity] = useState("Gent");
  const [favorites, setFavorites] = useFavorites();
  const [searchValue, setSearchValue] = useState("Gent");
  const [searchError, setSearchError] = useState("");

  function searchCity(e) {
    e.preventDefault();
    setSearchError("");

    if (!searchValue.trim()) {
      setSearchError("Please enter a city name");
      return;
    }

    if (searchValue.trim().length < 3) {
      setSearchError("Please enter a valid city name");
      return;
    }
    setCity(searchValue.trim());
  }

  return (
    <div className="outlet">
      <div className="wrapper flex-row wrap">
        <Search searchValue={searchValue} setSearchValue={setSearchValue} onSearch={searchCity} />
      </div>
      {searchError && (
        <>
          <span>Error</span>
          <strong>{searchError}</strong>
        </>
      )}

      <WeatherCard city={city} favorites={favorites} setFavorites={setFavorites} />

      <div className="wrapper flex-col">
        <h2>Favorite Cities</h2>
        {favorites.length === 0 && <p>No favorites yet.</p>}

        <div className="carousel-wrapper">
          <div className="wrapper flex-row carousel">
            {favorites.map((favoriteCity) => (
              <WeatherCard key={favoriteCity} city={favoriteCity} favorites={favorites} setFavorites={setFavorites} isFavorite={true} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
