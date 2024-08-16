"use client";
import React, { useState, useEffect, useCallback } from "react";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";
const img_url = "https://image.tmdb.org/t/p/w500";

function TopOfWeek() {
  const [topFilm, setTopFilm] = useState([]);
  const [personalFilm, setPersonalFilm] = useState({});

  const fetchFilmDetails = async (filmIds) => {
    const filmPromises = filmIds.map(async (id) => {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}`
        );
        if (!response.ok) {
          throw new Error(`Failed to fetch data for film ID ${id}`);
        }
        return await response.json();
      } catch (error) {
        console.error(`Error fetching data for film ID ${id}:`, error);
        return null;
      }
    });

    const filmsData = await Promise.all(filmPromises);
    return filmsData.filter((film) => film !== null);
  };

  useEffect(() => {
    const trendingMoviesAPILink =
      "https://api.themoviedb.org/3/trending/movie/week";

    async function getMovies() {
      try {
        const response = await fetch(
          `${trendingMoviesAPILink}?api_key=${apiKey}`
        );
        const data = await response.json();

        const mostPopularMovie = data.results.reduce(
          (prevMovie, currentMovie) => {
            return prevMovie.popularity > currentMovie.popularity
              ? prevMovie
              : currentMovie;
          }
        );

        setTopFilm({
          title: mostPopularMovie.title,
          overview: mostPopularMovie.overview,
          rating: Math.round(mostPopularMovie.vote_average * 10),
          posterPath: img_url + mostPopularMovie.poster_path,
          id: mostPopularMovie.id,
        });
      } catch (error) {
        console.log(error);
      }
    }

    getMovies();
  }, []);

  useEffect(() => {
    async function fetchMovieNews() {
      const url = new URL("https://newsapi.org/v2/everything");
      url.searchParams.append("q", "movies");
      url.searchParams.append("language", "en");
      url.searchParams.append("apiKey", "da69f5c7a372465195f0242004a870a4");
      url.searchParams.append("pageSize", 6);

      try {
        const response = await fetch(url.toString());

        if (!response.ok) {
          throw new Error("Failed to fetch news");
        }

        const data = await response.json();
        console.log(data);
        return data.articles;
      } catch (error) {
        console.error("Error fetching news:", error);
        return [];
      }
    }

    fetchMovieNews();
  }, []);

  useEffect(() => {
    const getPersonalWeeklyFilm = async () => {
      try {
        const response = await fetch("/api/getPersonalWeeklyFilm");
        const data = await response.json();

        if (response.status === 200) {
          setPersonalFilm(data.personalTopFilm);
        } else {
          console.log(data.error || "Error fetching personal top film.");
        }
      } catch (error) {
        console.log("Error fetching personal top film:", error);
      }
    };
    getPersonalWeeklyFilm();
  }, []);

  return (
    <section id="top-week-section">
      <Link
        className="ms-top-film-whole"
        href={{
          pathname: "/MoviePage",
          query: { mediaId: topFilm.id, mediaType: "movie" },
        }}
        onMouseEnter={() => HandleClick(topFilm.posterPath)}
      >
        <img
          src={topFilm.posterPath}
          className="ms-top-poster"
          alt="moviestuff film of the week"
        />
        <div className="ms-top-film-details">
          <h1 id="ms-top-title">Movie Stuff Film Of the Week</h1>
          <h1 className="ms-top-film-title">{topFilm.title}</h1>
        </div>
      </Link>

      <Link
        className="ms-top-film-whole"
        href={{
          pathname: "/MoviePage",
          query: { mediaId: personalFilm.id, mediaType: "movie" },
        }}
        onMouseEnter={() => HandleClick(personalFilm.poster_path)}
        style={{
          display: Object.keys(personalFilm).length !== 0 ? "flex" : "none",
        }}
      >
        <img
          src={img_url + personalFilm.poster_path}
          className="ms-top-poster"
          alt="moviestuff personal film of the week"
        />
        <div className="ms-top-film-details">
          <h1 id="ms-top-title">Your Personal film of the week</h1>
          <h1 className="ms-top-film-title">{personalFilm.title}</h1>
        </div>
      </Link>
    </section>
  );
}

export default TopOfWeek;
