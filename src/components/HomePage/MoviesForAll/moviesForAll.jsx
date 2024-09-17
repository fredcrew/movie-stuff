"use client";

import React, { useEffect, useState } from "react";
import MovieLists from "./moviesLists";
import "./moviesForAll.css";
import MovieCard from "./card";

const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";

function getRandomList(lists) {
  const keys = Object.keys(lists);
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  return lists[randomKey];
}

function MoviesForAllMain() {
  const [moviesData, setMoviesData] = useState([]);
  const [selectedList, setSelectedList] = useState(null);

  useEffect(() => {
    const list = getRandomList(MovieLists);
    setSelectedList(list);

    async function fetchMoviesData() {
      const newData = [];
      for (const movieTitle in list.movies) {
        const movieID = list.movies[movieTitle].ID;
        try {
          const response = await fetch(
            `https://api.themoviedb.org/3/movie/${movieID}?api_key=${apiKey}`
          );
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          const movieData = await response.json();
          newData.push(movieData);
        } catch (error) {
          console.log(`Error fetching data for ${movieTitle}: ${error}`);
        }
      }
      setMoviesData(newData);
    }

    fetchMoviesData();
  }, []);

  if (!selectedList) return null;

  return (
    <section className="page1">
      <header className="movies-all-title">{selectedList.theme}</header>
      <section id="movie-main">
        {moviesData.map((movieData, index) => (
          <MovieCard movieData={movieData} key={index} />
        ))}
      </section>
    </section>
  );
}

export default MoviesForAllMain;
