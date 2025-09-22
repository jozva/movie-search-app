import axios from "axios";

const API_KEY = "c7584ed3"; // உங்கள் OMDb API key
const BASE_URL = "https://www.omdbapi.com/";

// 🔍 Search movies by title
export const searchMovies = async (query, page = 1, type = "") => {
  try {
    const res = await axios.get(BASE_URL, {
      params: { s: query, page, type, apikey: API_KEY },
    });
    return res.data;
  } catch (err) {
    console.error("Error fetching search results", err);
    throw err;
  }
};

// 🎬 Get details of a single movie by IMDb ID
export const getMovieDetails = async (id) => {
  try {
    const res = await axios.get(BASE_URL, {
      params: { i: id, apikey: API_KEY },
    });
    return res.data;
  } catch (err) {
    console.error("Error fetching movie details", err);
    throw err;
  }
};
