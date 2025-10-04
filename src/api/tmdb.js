const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchPopularMovies() {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
  const data = await res.json();

  return data.results.map(movie => ({
    ...movie,
    posterUrl: movie.poster_path ? `https://image.tmdb.org/t/p/w200${movie.poster_path}` : null
  }));
}

export async function searchMovies(query) {
  const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
  const data = await res.json();
  return data.results.map(movie => ({
    ...movie,
    posterUrl: movie.poster_path ? `https://image.tmdb.org/t/p/w200${movie.poster_path}` : null
  }));
}
