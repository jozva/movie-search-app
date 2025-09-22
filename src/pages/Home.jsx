import { useState, useEffect } from "react";
import Searchbar from "../components/Searchbar";
import FilterDropdown from "../components/FilterDropdown";
import MovieCard from "../components/Moviecard";
import Pagination from "../components/Pagination";
import { searchMovies } from "../services/OmdbApi";

function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("batman");
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [type, setType] = useState("");

  const fetchMovies = async () => {
    try {
      const apiPage = Math.ceil((page * 8) / 10);
      const data = await searchMovies(query, apiPage, type);

      if (data.Response === "True") {
        const offset = ((page - 1) * 8) % 10;
        let items = data.Search.slice(offset, offset + 8);

        if (items.length < 8 && parseInt(data.totalResults) > apiPage * 10) {
          const nextData = await searchMovies(query, apiPage + 1, type);
          if (nextData.Response === "True") {
            const remaining = 8 - items.length;
            items = items.concat(nextData.Search.slice(0, remaining));
          }
        }

        setMovies(items);
        setTotalResults(parseInt(data.totalResults));
      } else {
        setMovies([]);
        setTotalResults(0);
      }
    } catch (error) {
      console.error(error);
      setMovies([]);
      setTotalResults(0);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [query, page, type]);

  const handleFavChange = () => {
    // Force re-render to update button state
    setMovies([...movies]);
  };

  return (
    <div className="p-4">
      <div className="flex gap-2 mb-4">
        <Searchbar
          onSearch={(q) => {
            setQuery(q);
            setPage(1);
          }}
        />
        <FilterDropdown
          onChange={(t) => {
            setType(t);
            setPage(1);
          }}
        />
      </div>

      {movies.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {movies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onFavChange={handleFavChange} // Real-time update
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-400">No results found</p>
      )}

      <Pagination
        currentPage={page}
        totalResults={totalResults}
        onPageChange={setPage}
      />
    </div>
  );
}

export default Home;
