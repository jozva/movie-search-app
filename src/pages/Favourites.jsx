import { useState, useEffect } from "react";
import MovieCard from "../components/Moviecard";

function Favourites() {
  const [favourites, setFavourites] = useState([]);

  const loadFavourites = () => {
    const stored = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(stored);
  };

  useEffect(() => {
    loadFavourites();
  }, []);

  const handleRemove = (imdbID) => {
    const updated = favourites.filter((m) => m.imdbID !== imdbID);
    localStorage.setItem("favourites", JSON.stringify(updated));
    setFavourites(updated);
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Favourites</h2>
      {favourites.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {favourites.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onFavChange={loadFavourites} // Real-time update
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-400 text-center">No favourites yet.</p>
      )}
    </div>
  );
}

export default Favourites;
