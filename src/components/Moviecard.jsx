import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie, onFavChange }) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favourites")) || [];
    setIsFav(stored.some((m) => m.imdbID === movie.imdbID));
  }, [movie]);

  const toggleFavourite = () => {
    let stored = JSON.parse(localStorage.getItem("favourites")) || [];
    if (isFav) {
      stored = stored.filter((m) => m.imdbID !== movie.imdbID);
    } else {
      stored.push(movie);
    }
    localStorage.setItem("favourites", JSON.stringify(stored));
    setIsFav(!isFav);

    // Notify parent about change
    if (onFavChange) onFavChange();
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-md overflow-hidden hover:scale-105 transition m-5 relative">
      <Link to={`/movie/${movie.imdbID}`}>
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/vite.svg"}
          alt={movie.Title}
          className="w-full h-60 object-cover rounded"
        />
      </Link>
      <div className="p-2">
        <h3 className="text-white text-lg truncate">{movie.Title}</h3>
        <p className="text-gray-400 text-sm">
          {movie.Year} • {movie.Type}
        </p>
        <button
          onClick={toggleFavourite}
          className={`mt-2 px-2 py-1 rounded text-white ${
            isFav
              ? "bg-red-600 hover:bg-red-700"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isFav ? "Remove Favourite" : "Add Favourite"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
