import React from "react";
import { getVideoTrailer, getFilmData } from "../../Fetches/TMDBFetches";
import { getFilmRatings } from "../../Fetches/MongoDBGets";
import WatchListFunctions from "./WatchListFunctions";
import PieChart, { preparePieChartData } from "../../Functions/PieChart";
import styles from "./TopSection.module.css";
import Image from "next/image";
const YTLink = "https://www.youtube.com/embed/";

async function TopSection({ mediaId, mediaType }) {
  const isLoggedIn = false;
  const videoTrailer = await getVideoTrailer(mediaId, mediaType);
  const filmData = await getFilmData(mediaId, mediaType);
  const filmRatings = await getFilmRatings(mediaId);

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

  return (
    <>
      <iframe
        src={
          // playVideo === true
          `${YTLink}${videoTrailer}?autoplay=1&mute=1&start=10&controls=0`
          // : ""
        }
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="no-referrer"
        className={styles["movie-video"]}
        style={{
          position: "fixed",
          top: "-123px",
          left: "-200px",
          width: "150%",
          scale: "1.2",
          height: "140%",
          zIndex: 0,
          opacity: 0.05,
        }}
      ></iframe>
      <section className={styles["top-section"]}>
        <Image
          src={filmData.poster}
          alt="Poster"
          className={styles["movie-poster"]}
          width={200}
          height={200}
        />

        <section className={styles["middle-section"]}>
          <div className={styles["top-bar"]}>
            <h1 className={styles["movie-name"]}>
              {filmData.title ? filmData.title : filmData.name}
            </h1>
            <WatchListFunctions mediaID={mediaId} mediaType={mediaType} />
          </div>

          <section className={styles["rating-section"]}>
            <nav className={styles["ratings"]}>
              <div>
                <h1>External Rating</h1>
                <h2>{filmData.rating}%</h2>
              </div>
              <div>
                <h1>Movie Stuff Rating</h1>
                {filmRatings.Rating ? (
                  <h2>{filmRatings.Rating}%</h2>
                ) : (
                  <h2>N/A</h2>
                )}
              </div>
            </nav>
            <nav className={styles["rating-section-film-data"]}>
              <h1>{mediaType === "movie" ? "Runtime" : "Episode Length"}</h1>
              <h1>
                {filmData.releaseDate ? "Release Date" : "First Air Date"}
              </h1>
              <h3>
                {filmData.runtime
                  ? filmData.runtime
                  : filmData.episode_run_time
                  ? `${filmData.episode_run_time}mins`
                  : "N/A"}
              </h3>
              <h3>
                {filmData.releaseDate
                  ? filmData.releaseDate.substring(0, 4)
                  : filmData.firstAirDate
                  ? filmData.firstAirDate.substring(0, 4)
                  : "N/A"}
              </h3>
            </nav>
          </section>
        </section>

        <div className={styles["video-container"]}>
          <iframe
            src={YTLink + videoTrailer + "?autoplay=1&mute=1&controls=1"}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="no-referrer"
            className={styles["movie-video"]}
          ></iframe>
        </div>
      </section>

      <nav className={styles["bottom-section"]}>
        <section className={styles.block}>
          <h1 className={styles.tagline}>`{filmData.tagLine}`</h1>
          <p className={styles["film-overview"]}>{filmData.overview}</p>
          <div className={styles.genres}>
            {filmData.genres &&
              filmData.genres.map((genre) => (
                <div key={genre.id} className={styles.genre}>
                  {genreNames[genre.id]}
                </div>
              ))}
          </div>
        </section>

        <PieChart mediaId={mediaId} />
      </nav>
    </>
  );
}

export default TopSection;
