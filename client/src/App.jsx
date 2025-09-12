import { useEffect, useState } from "react";
import WeatherCard from "./components/WeatherCard";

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

  function searchCity(e) {
    e.preventDefault();
    setCity(searchValue);
  }

  return (
    <div className="outlet">
      <div className="wrapper flex-row wrap">
        <label className="small-info search-label">Search city</label>
        <input className="search" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} placeholder="City" />
        <button className="button btn-search" onClick={(e) => searchCity(e)}>
          Search
        </button>
      </div>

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
