"use client";
import React, { useState, useEffect } from "react";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";
import { useApi } from "@/Functions/APIContext";
const img_url = "https://image.tmdb.org/t/p/w500";

function TopOfWeek() {
  const [topFilm, setTopFilm] = useState([]);
  const [personalFilm, setPersonalFilm] = useState();

  const { user } = useApi();

  useEffect(() => {
    const getPersonalFilm = async () => {
      if (user && user.personalFilm !== 0) {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${user.personalFilm}?api_key=${apiKey}`
        );

        if (response.ok) {
          const data = await response.json();
          setPersonalFilm(data);
        }
      }
    };
    getPersonalFilm();
  }, [user]);

  useEffect(() => {
    const test = async () => {
      const response = await fetch("/api/updatePersonalWeeklyFilm", {
        method: "GET",
      });

      const data = await response.json();
    };

    test();
  }, []);

  useEffect(() => {
    const getTopFilm = async () => {
      const response = await fetch(`/api/getMovieStuffFilm`);

      const data = await response.json();
      setTopFilm(data.data);
    };
    getTopFilm();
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
          src={img_url + topFilm.poster_path}
          className="ms-top-poster"
          alt="moviestuff film of the week"
        />
        <div className="ms-top-film-details">
          <h1 id="ms-top-title">Movie Stuff Film Of the Week</h1>
          <h1 className="ms-top-film-title">{topFilm.title}</h1>
        </div>
      </Link>

      {typeof personalFilm === "object" && (
        <Link
          className="ms-top-film-whole"
          href={{
            pathname: "/MoviePage",
            query: { mediaId: personalFilm.id, mediaType: "movie" },
          }}
          onMouseEnter={() => HandleClick(personalFilm.poster_path)}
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
      )}
    </section>
  );
}

export default TopOfWeek;
