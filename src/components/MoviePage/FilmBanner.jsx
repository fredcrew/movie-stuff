"use client";
import React, { useEffect, useState } from "react";
import styles from "./FilmBanner.module.css";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/w500";
import Image from "next/image";

function FilmBanner({ mediaId, mediaType }) {
  const [scrolled, setScrolled] = useState(false);
  const [backdropPath, setBackdropPath] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      if (scrollPosition > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  useEffect(() => {
    async function getFilmBackdrop() {
      try {
        if (!mediaType || !mediaId) {
          return;
        }

        const backdropAPI = await (
          await fetch(
            `https://api.themoviedb.org/3/${mediaType}/${mediaId}/images?api_key=${apiKey}`
          )
        ).json();

        const backdropPosterFull = img_url + backdropAPI.logos[0].file_path;
        setBackdropPath(backdropPosterFull);
      } catch (error) {
        console.log(`Error in question: ${error}`);
      }
    }

    getFilmBackdrop();
  }, [mediaId, mediaType]);

  return (
    <>
      <Image
        src={backdropPath}
        alt="Backdrop Poster"
        className={`${styles["backdrop-poster"]} ${
          scrolled ? styles["scroll-background"] : ""
        }`}
        width={1920}
        height={1080}
      />
    </>
  );
}

export default FilmBanner;
