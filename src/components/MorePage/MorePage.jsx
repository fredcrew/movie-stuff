"use client";

import React, { useEffect, useState } from "react";
import styles from "./MorePage.module.css";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
import Poster from "../../Media/Oppenheimer.jpg";
const img_url = "https://image.tmdb.org/t/p/w500";
import {
  getVideoTrailers,
  getFilmData,
  getMovieImages,
} from "@/Fetches/TMDBFetches";
const YTLink = "https://www.youtube.com/embed/";
import Image from "next/image";
import { IoIosArrowDropdownCircle } from "react-icons/io";

function MorePageMain({ mediaId, mediaType, type }) {
  const [videoTrailers, setVideoTrailers] = useState([]);
  const [title, setTitle] = useState("");
  const [backdrops, setBackdrops] = useState([]);
  const [logos, setLogos] = useState([]);
  const [posters, setPosters] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImages, setCurrentImages] = useState([]);
  const [startTouchX, setStartTouchX] = useState(0);
  const [endTouchX, setEndTouchX] = useState(0);

  useEffect(() => {
    const getTrailers = async () => {
      try {
        const trailers = await getVideoTrailers(mediaId, mediaType);

        setVideoTrailers(trailers);
        return trailers;
      } catch (error) {
        console.log(error);
      }
    };

    getTrailers();
  }, [mediaId, mediaType]);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await getFilmData(mediaId, mediaType);
        setTitle(data.title ? data.title : data.name);
        return data;
      } catch {
        console.log(error);
      }
    };

    getData();
  }, [mediaId, mediaType]);

  useEffect(() => {
    const getImages = async () => {
      try {
        const data = await getMovieImages(mediaId, mediaType);

        setPosters(data.posters);
        setLogos(data.logos);
        setBackdrops(data.backdrops);
        return data;
      } catch {
        console.log(error);
      }
    };

    getImages();
  }, [mediaId, mediaType]);

  const disableScroll = () => {
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
    document.body.style.top = `-${scrollY}px`;
  };

  const enableScroll = () => {
    const scrollY = document.body.style.top;
    document.body.style.position = "";
    document.body.style.width = "";
    document.body.style.top = "";
    window.scrollTo(0, parseInt(scrollY || "0") * -1);
  };

  const openImage = (images, index) => {
    setIsOpen(true);
    setCurrentImages(
      images.map((img) => (img.file_path ? img_url + img.file_path : img))
    );

    setCurrentIndex(index);
    disableScroll();
  };

  const prevImage = (event) => {
    event.stopPropagation();
    setCurrentIndex((prevIndex) =>
      prevIndex > 0 ? prevIndex - 1 : currentImages.length - 1
    );
  };

  const nextImage = (event) => {
    event.stopPropagation();
    setCurrentIndex((prevIndex) =>
      prevIndex < currentImages.length - 1 ? prevIndex + 1 : 0
    );
  };

  const exitImage = () => {
    setIsOpen(false);
    enableScroll();
  };
  const handleTouchStart = (e) => {
    setStartTouchX(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setEndTouchX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    const distance = startTouchX - endTouchX;

    const threshold = 50;

    if (distance > threshold) {
      nextImage(e);
    } else if (distance < -threshold) {
      prevImage(e);
    } else {
      exitImage();
    }
  };

  return (
    <>
      <nav className={styles.nav}>
        {type === "videos" && (
          <>
            {title ? (
              <h1>Showing Videos from {title}</h1>
            ) : (
              <h1>Showing Videos</h1>
            )}
            <section className={styles.results}>
              {Array.isArray(videoTrailers) && videoTrailers.length > 0 ? (
                videoTrailers.map((trailer) => (
                  <div className={styles.result} key={trailer.key}>
                    <iframe
                      src={`${YTLink}${trailer.key}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="no-referrer"
                      className={styles["yt-video"]}
                    ></iframe>
                  </div>
                ))
              ) : (
                <div></div>
              )}
            </section>
          </>
        )}

        {type === "Images" && (
          <>
            {title ? (
              <h1>Showing Images from {title}</h1>
            ) : (
              <h1>Showing Videos</h1>
            )}

            <section className={styles.results}>
              <h2>Posters</h2>
              {Array.isArray(posters) && posters.length > 0 ? (
                posters.slice(0, 30).map((poster, index) => (
                  <div
                    className={styles.result}
                    key={poster.file_path}
                    onClick={() => openImage(posters, index)}
                  >
                    <Image
                      src={img_url + poster.file_path}
                      width={100}
                      height={100}
                      alt="Movie Image, poster"
                    />
                  </div>
                ))
              ) : (
                <div></div>
              )}

              <h2>Backdrops</h2>
              {Array.isArray(backdrops) && backdrops.length > 0 ? (
                backdrops.slice(0, 30).map((backdrop, index) => (
                  <div
                    className={styles.result}
                    key={backdrop.file_path}
                    onClick={() => openImage(backdrops, index)}
                  >
                    <Image
                      src={img_url + backdrop.file_path}
                      width={100}
                      height={100}
                      alt="Movie Image, backdrop"
                    />
                  </div>
                ))
              ) : (
                <div></div>
              )}

              <h2>Logos</h2>
              {Array.isArray(logos) && logos.length > 0 ? (
                logos.slice(0, 30).map((logo, index) => (
                  <div
                    className={styles.result}
                    key={logo.file_path}
                    onClick={() => openImage(logos, index)}
                  >
                    <Image
                      src={img_url + logo.file_path}
                      width={100}
                      height={100}
                      alt="movie image for Logo"
                    />
                  </div>
                ))
              ) : (
                <div></div>
              )}
            </section>
          </>
        )}
      </nav>
      {isOpen && (
        <div
          className={styles["backdrop"]}
          onClick={exitImage}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchMove={handleTouchMove}
        >
          <div
            className={styles["image-info"]}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles["back-arrow"]} onClick={(e) => nextImage(e)}>
              <IoIosArrowDropdownCircle />
            </div>
            <Image
              src={img_url + currentImages[currentIndex]}
              width={100}
              height={100}
              alt="Movie Stuff"
              className={styles["chosen-image"]}
            />
            <div
              className={styles["forward-arrow"]}
              onClick={(e) => prevImage(e)}
            >
              <IoIosArrowDropdownCircle />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MorePageMain;
