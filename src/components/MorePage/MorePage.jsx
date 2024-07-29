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
        console.log(data);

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

  const openImage = () => {
    setIsOpen(true);
    disableScroll();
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
                posters.slice(0, 30).map((poster) => (
                  <div
                    className={styles.result}
                    key={poster.file_path}
                    onClick={() => openImage(posters, index)}
                  >
                    <Image
                      src={img_url + poster.file_path}
                      width={100}
                      height={100}
                    />
                  </div>
                ))
              ) : (
                <div></div>
              )}

              <h2>Backdrops</h2>
              {Array.isArray(backdrops) && backdrops.length > 0 ? (
                backdrops.slice(0, 30).map((backdrop) => (
                  <div className={styles.result} key={backdrop.file_path}>
                    <Image
                      src={img_url + backdrop.file_path}
                      width={100}
                      height={100}
                    />
                  </div>
                ))
              ) : (
                <div></div>
              )}

              <h2>Logos</h2>
              {Array.isArray(logos) && logos.length > 0 ? (
                logos.slice(0, 30).map((logo) => (
                  <div className={styles.result} key={logo.file_path}>
                    <Image
                      src={img_url + logo.file_path}
                      width={100}
                      height={100}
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
      {!isOpen && (
        <div className={styles["backdrop"]}>
          <div>
            <IoIosArrowDropdownCircle />
            <Image src={Poster} width={100} height={100} alt="Movie Stuff" />
            <IoIosArrowDropdownCircle />
          </div>
        </div>
      )}
    </>
  );
}

export default MorePageMain;
