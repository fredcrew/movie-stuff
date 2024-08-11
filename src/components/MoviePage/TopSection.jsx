import React from "react";
import { getFilmBackdrop } from "./Fetches";
import { getFilmData, getVideoTrailer } from "@/Fetches/TMDBFetches";
import MovieStuffRatings from "./MovieStuffRating";
import styles from "./TopSection.module.css";
import Image from "next/image";
import bucket from "../../Media/popcornBucket.png";
import Overview from "./Overview";
import RatingSection from "./RatingSection";
import FilmRatings from "./FilmRatings";
import WatchListFunctions from "./WatchListFunctions";
const YTLink = "https://www.youtube.com/embed/";

async function TopSection({ mediaId, mediaType }) {
  const filmBanner = await getFilmBackdrop(mediaId, mediaType);
  const filmData = await getFilmData(mediaId, mediaType);
  const videoTrailer = await getVideoTrailer(mediaId, mediaType);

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
    <div className={styles["movie-page"]}>
      <Image
        src={filmBanner}
        width={780}
        height={70}
        alt="film Banner"
        className={styles.banner}
      />
      <section className={styles["poster-section"]}>
        <Image
          src={filmData.poster}
          width={120}
          height={140}
          className={styles.poster}
          alt="movie poster"
        />

        <div className={styles["top-details"]}>
          <div>
            <h1>{filmData.title}</h1>
            <p className={styles["year-director"]}>
              <span>
                {filmData.releaseDate
                  ? filmData.releaseDate.slice(0, 4)
                  : filmData.firstAirDate.slice(0, 4)}
              </span>{" "}
              <span>•</span> <span>Ryan Coogler</span>
            </p>
          </div>

          <div className={styles["details-grid"]}>
            <div className={styles["score-item"]}>
              <h2 className={styles["score-title"]}>External</h2>
              <div>
                <Image
                  src={bucket}
                  width={50}
                  height={35}
                  alt="Popcorn Bucket"
                />
                <p className={styles["score-value"]}>{filmData.rating}%</p>
              </div>{" "}
            </div>
            <div className={styles["score-item"]}>
              <h2 className={styles["score-title"]}>Movie Stuff</h2>
              <div>
                <Image src={bucket} width={50} height={35} alt="Bucket" />
                <MovieStuffRatings mediaId={mediaId} />{" "}
              </div>
            </div>
          </div>
          <div className={styles["large-screen-overview"]}>
            <Overview overview={filmData.overview} tagLine={filmData.tagLine} />
          </div>
          <WatchListFunctions mediaId={mediaId} mediaType={mediaType} />
        </div>
      </section>

      <div className={styles["small-screen-overview"]}>
        <Overview overview={filmData.overview} tagLine={filmData.tagLine} />
      </div>

      <div className={styles["large-screen-yt-video-section"]}>
        <section className={styles["details-section"]}>
          <h1>Details</h1>

          <div className={styles["detail-bit"]}>
            <p className={styles["detail-title"]}>DIRECTOR</p>
            <p className={styles["detail-content"]}>Christopher Nolan</p>
          </div>

          <div className={styles["detail-bit"]}>
            <p className={styles["detail-title"]}>RUNTIME</p>
            <p className={styles["detail-content"]}>{filmData.runtime}</p>
          </div>

          <div className={styles["detail-bit"]}>
            <p className={styles["detail-title"]}>GENRES</p>
            <div className={styles["detail-content"]}>
              {filmData.genres.map((genre, index) => (
                <p key={index}>{genreNames[genre.id]}</p>
              ))}
            </div>
          </div>

          <div className={styles["detail-bit"]}>
            <p className={styles["detail-title"]}>RELEASE DATE</p>
            <p className={styles["detail-content"]}>
              {filmData.releaseDate
                ? filmData.releaseDate
                : filmData.firstAirDate}
            </p>
          </div>

          {mediaType === "movie" && (
            <div className={styles["detail-bit"]}>
              <p className={styles["detail-title"]}>BOX OFFICE</p>
              <p className={styles["detail-content"]}>
                ${filmData.revenue.toLocaleString()}
              </p>
            </div>
          )}
        </section>

        <iframe
          src={YTLink + videoTrailer + "?autoplay=1&mute=1&controls=1"}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="no-referrer"
          className={styles["movie-video"]}
        ></iframe>
      </div>

      <FilmRatings mediaId={mediaId} mediaType={mediaType} />

      <RatingSection mediaId={mediaId} mediaType={mediaType} />
    </div>
  );
}

export default TopSection;
