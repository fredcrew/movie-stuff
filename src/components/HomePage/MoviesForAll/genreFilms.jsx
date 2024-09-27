"use client";

import React, { useEffect, useState } from "react";
import MovieCard from "./card";

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

function getRandomGenre(genres) {
  const filteredGenres = genres.filter((genre) => genre.id !== 99); // Exclude genre with ID 99
  const randomIndex = Math.floor(Math.random() * filteredGenres.length);
  return filteredGenres[randomIndex];
}

function GenreMovies() {
  const [moviesData, setMoviesData] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);

  useEffect(() => {
    async function fetchRandomGenreAndMovies() {
      try {
        const genreResponse = await fetch(
          `https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}&language=en-US`
        );
        const genreData = await genreResponse.json();

        if (genreData.genres && genreData.genres.length > 0) {
          const randomGenre = getRandomGenre(genreData.genres);
          setSelectedGenre(randomGenre);

          const movieResponse = await fetch(
            `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${randomGenre.id}`
          );
          const movieData = await movieResponse.json();
          setMoviesData(movieData.results);
        }
      } catch (error) {
        console.log("Error fetching genres or movies:", error);
      }
    }

    fetchRandomGenreAndMovies();
  }, []);

  if (!selectedGenre) return null;

  const genreTitles = {
    28: "High-Octane Action",
    12: "Epic Adventures",
    16: "Animated Wonders",
    35: "Laugh Out Loud Comedies",
    80: "Intriguing Crimes",
    18: "Emotional Dramas",
    10751: "Family-Friendly Fun",
    14: "Magical Fantasies",
    36: "Historical Epics",
    27: "Terrifying Horror",
    10402: "Musical Masterpieces",
    9648: "Mind-Bending Mysteries",
    10749: "Romantic Escapes",
    878: "Futuristic Sci-Fi",
    10770: "Made-for-TV Movies",
    53: "Edge-of-Your-Seat Thrillers",
    10752: "War Dramas",
    37: "Wild Westerns",
  };

  function getCustomTitle(genreId) {
    return genreTitles[genreId] || "Unknown Genre";
  }

  return (
    <section className="page1">
      <header className="movies-all-title">
        {getCustomTitle(selectedGenre.id)}
      </header>

      <section id="movie-main">
        {moviesData.map((movieData) => (
          <MovieCard key={movieData.id} movieData={movieData} />
        ))}
      </section>
    </section>
  );
}

export default GenreMovies;
