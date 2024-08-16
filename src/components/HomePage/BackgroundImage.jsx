"use client";

import React, { useEffect, useState } from "react";
import "./Home.css";
import Link from "next/link";
import { FaChevronCircleDown } from "react-icons/fa";
import HandleClick from "@/Functions/HandleClick";
import { fetchBackgroundImage } from "@/Fetches/TMDBFetches";

function BackgroundImage() {
  const [imagePath, setImagePath] = useState("");
  const [datas, setData] = useState({});

  const handleScroll = () => {
    window.scrollBy({ top: 700, left: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const getData = async () => {
      const { movieImagePath, data } = await fetchBackgroundImage();

      setData(data);
      setImagePath(movieImagePath);
    };
    getData();
  }, []);

  return (
    <>
      <img
        src={imagePath}
        alt="Movie Stuff Film of the week"
        id="background-image"
      />
      <div className="movie-stuff-intro-main">
        <h1>WELCOME TO MOVIE STUFF</h1>
        <h3>
          <span>Rate</span> <span>Discover</span> <span>Share</span>
        </h3>
        <FaChevronCircleDown className="arrow" onClick={handleScroll} />
      </div>

      <Link
        className="image-details-whole"
        href={{
          pathname: "/MoviePage",
          query: { mediaId: datas.id, mediaType: "movie" },
        }}
        onClick={() => HandleClick(details.poster_path)}
      >
        <h1 id="trending-image-header">Trending:</h1>
        <h2 id="image-title">{datas ? datas.title : "Loading..."}</h2>
      </Link>
    </>
  );
}

export default BackgroundImage;
