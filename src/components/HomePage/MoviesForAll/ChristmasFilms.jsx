"use client";

import React from "react";
import MovieCard from "./card";
import "./moviesForAll.css";

function ChristmasFilms() {
  const ChristmasMovies = {
    771: {
      id: 771,
      title: "Home Alone",
      poster_path: "/zYPsleQJo1n1rBPlecJBRb3iwSO.jpg",
    },
    10719: {
      id: 10719,
      title: "Elf",
      poster_path: "/oOleziEempUPu96jkGs0Pj6tKxj.jpg",
    },
    5255: {
      id: 5255,
      title: "The Polar Express",
      poster_path: "/eOoCzH0MqeGr2taUZO4SwG416PF.jpg",
    },
    360920: {
      id: 360920,
      title: "The Grinch",
      poster_path: "/smxA8yvZ0LzDPer9BIRd4pyOpx1.jpg",
    },
    508: {
      id: 508,
      title: "Love Actually",
      poster_path: "/1ODdWLpyOnIVl0l67GrdaFDlJGf.jpg",
    },
    17979: {
      id: 17979,
      title: "A Christmas Carol",
      poster_path: "/xNwlAIdx1Ln28GRiQttUP9Gojy2.jpg",
    },
    10147: {
      id: 10147,
      title: "Bad Santa",
      poster_path: "/rfClLIyeHqpMofmrPY8DaLe4z9x.jpg",
    },
    74465: {
      id: 74465,
      title: "Arthur Christmas",
      poster_path: "/yF7SNheAGWavNnjbAronedwjC1N.jpg",
    },
    9479: {
      id: 9479,
      title: "The Nightmare Before Christmas",
      poster_path: "/oQffRNjK8e19rF7xVYEN8ew0j7b.jpg",
    },
    562: {
      id: 562,
      title: "Die Hard",
      poster_path: "/yFihWxQcmqcaBR31QM6Y8gT6aYV.jpg",
    },
    508965: {
      id: 508965,
      title: "Klaus",
      poster_path: "/q125RHUDgR4gjwh1QkfYuJLYkL.jpg",
    },
    1581: {
      id: 1581,
      title: "The Holiday",
      poster_path: "/n26GUumac5MrzpJiv0DPI7MMIUJ.jpg",
    },
    9647: {
      id: 9647,
      title: "Scrooged",
      poster_path: "/2jyzx7yRAxyqjEESob3d8U1pRcr.jpg",
    },
    10510: {
      id: 10510,
      title: "Miracle on 34th Street",
      poster_path: "/iUTPKkljdEjPlcPPYgbUz7APnHu.jpg",
    },
    1585: {
      id: 1585,
      title: "It's a Wonderful Life",
      poster_path: "/bSqt9rhDZx1Q7UZ86dBPKdNomp2.jpg",
    },
    549053: {
      id: 549053,
      title: "Last Christmas",
      poster_path: "/kDEjffiKgjuGo2DRzsqfjvW0CQh.jpg",
    },
    10437: {
      id: 10437,
      title: "The Muppet Christmas Carol",
      poster_path: "/ssrV29QSVVJuemBHho0Qx7pFYak.jpg",
    },
    49522: {
      id: 49522,
      title: "Nativity!",
      poster_path: "/2APY35DdgOmQIJlVpnjI7Kanjyb.jpg",
    },
    845781: {
      id: 845781,
      title: "Red One",
      poster_path: "/cdqLnri3NEGcmfnqwk2TSIYtddg.jpg",
    },
  };

  return (
    <section className="page1">
      <header className="movies-all-title">Christmas Is Coming!</header>

      <section id="movie-main">
        {Object.values(ChristmasMovies).map((movie) => (
          <MovieCard key={movie.id} movieData={movie} />
        ))}
      </section>
    </section>
  );
}

export default ChristmasFilms;
