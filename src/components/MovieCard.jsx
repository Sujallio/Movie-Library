import React from "react";
import { useWatchlist } from "../context/WatchlistContext";

export default function MovieCard({ movie }) {
  const { addMovie, removeMovie, isInWatchlist } = useWatchlist();

  return (
    <div className="bg-white shadow-md rounded p-2 flex flex-col items-center">
     
      <img
        src={movie.poster_path ? `https://image.tmdb.org/t/p/w200${movie.poster_path}` : "https://via.placeholder.com/200x300"}
        alt={movie.title}
        className="rounded mb-2"
      />
      <h3 className="text-lg font-bold mb-1">{movie.title}</h3>
      {isInWatchlist(movie.id) ? (
        <button
          onClick={() => removeMovie(movie.id)}
          className="bg-red-500 text-white px-2 py-1 rounded"
        >
          Remove
        </button>
      ) : (
        <button
          onClick={() => addMovie(movie)}
          className="bg-blue-500 text-white px-2 py-1 rounded"
        >
          Add to Watchlist
        </button>
      )}
    </div>
  );
}
