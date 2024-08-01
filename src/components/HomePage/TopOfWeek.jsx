"use client";
import React, { useState, useEffect, useCallback } from "react";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
import Link from "next/link";
import Image from "next/image";
import HandleClick from "@/Functions/HandleClick";
const img_url = "https://image.tmdb.org/t/p/w500";

const genreNames = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};
const genreIds = Object.fromEntries(
  Object.entries(genreNames).map(([id, name]) => [name, id])
);

function TopOfWeek() {
  const [topFilm, setTopFilm] = useState([]);
  const [personalTopFilmData, setPersonalTopFilmData] = useState({
    genres: [],
    maxRuntime: 120,
    minRuntime: 0,
    maxReleaseDate: "",
    minReleaseDate: "",
  });

  const [personalFilm, setPersonalFilm] = useState({});
  const [hasDiscovered, setHasDiscovered] = useState(false);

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

  const personalFilmData = (filmData) => {
    let genres = [];
    let minRuntime = filmData[0].runtime;
    let maxRuntime = filmData[0].runtime;
    let minReleaseDate = filmData[0].release_date;
    let maxReleaseDate = filmData[0].release_date;

    filmData.forEach((film) => {
      if (film.runtime < minRuntime) {
        minRuntime = film.runtime;
      }

      if (film.runtime > maxRuntime) {
        maxRuntime = film.runtime;
      }

      const filmYear = Number(film.release_date.substring(0, 4));
      const minYear = Number(minReleaseDate.substring(0, 4));
      const maxYear = Number(maxReleaseDate.substring(0, 4));

      if (
        filmYear < minYear ||
        (filmYear === minYear && film.release_date < minReleaseDate)
      ) {
        minReleaseDate = film.release_date;
      }

      if (
        filmYear > maxYear ||
        (filmYear === maxYear && film.release_date > maxReleaseDate)
      ) {
        maxReleaseDate = film.release_date;
      }

      film.genres.forEach((genre) => {
        if (!genres.includes(genre.name)) {
          genres.push(genre.name);
        }
      });
    });

    setPersonalTopFilmData({
      genres: genres.slice(0, 4),
      maxRuntime,
      minRuntime,
      maxReleaseDate,
      minReleaseDate,
    });
  };

  const personalTopFilmDiscover = useCallback(async () => {
    const { genres, maxReleaseDate, minReleaseDate, minRuntime, maxRuntime } =
      personalTopFilmData;

    const genreIdsArray = genres.map((genre) => genreIds[genre]).slice(0, 3);

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${genreIdsArray.join(
          ","
        )}&with_runtime.gte=${minRuntime}&with_runtime.lte=${maxRuntime}&release_date.gte=${minReleaseDate}&release_date.lte=${maxReleaseDate}`
      );

      const data = await response.json();

      setPersonalFilm(data.results[0]);
    } catch (error) {
      console.log(error);
    }
  }, [personalTopFilmData]);

  useEffect(() => {
    const getPersonalWeeklyFilm = async () => {
      try {
        const response = await fetch("/api/getPersonalWeeklyFilm");

        const data = await response.json();

        if (response.status === 200) {
          const filmIds = data.latestFilmIds;
          const filmData = await fetchFilmDetails(filmIds);

          personalFilmData(filmData);
        }
      } catch (error) {
        console.log(error);
      }
    };
    getPersonalWeeklyFilm();
  }, []);

  useEffect(() => {
    if (personalTopFilmData.maxReleaseDate !== "" && !hasDiscovered) {
      setHasDiscovered(true);
      personalTopFilmDiscover();
    }
  }, [personalTopFilmData, hasDiscovered, personalTopFilmDiscover]);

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
        <Image
          src={topFilm.posterPath}
          className="ms-top-poster"
          width={100}
          height={50}
          alt="moviestuff"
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
        <Image
          src={img_url + personalFilm.poster_path}
          className="ms-top-poster"
          width={100}
          height={200}
          alt="moviestuff"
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
