import React from "react";
import CastCrewSection from "./CastCrewSection";
import styles from "./BottomSection.module.css";
import {
  getVideoTrailers,
  getMovieImages,
  getFilmData,
} from "../../Fetches/TMDBFetches";
const YTLink = "https://www.youtube.com/embed/";
const img_url = "https://image.tmdb.org/t/p/w500";
import Image from "next/image";
import SimilarFilms from "./SimilarFilms";
import ShowMoreImages, { ShowMoreVideos } from "./ShowMoreButtons";

async function BottomSection({ mediaId, mediaType }) {
  const videoTrailers = await getVideoTrailers(mediaId, mediaType);
  const movieImages = await getMovieImages(mediaId, mediaType);
  const filmData = await getFilmData(mediaId, mediaType);

  return (
    <nav className={styles.nav}>
      <main className={styles["main"]}>
        <CastCrewSection mediaId={mediaId} mediaType={mediaType} />

        <section className={styles["videos-section"]}>
          <div className={styles["top-titles"]}>
            <h1 className={styles["titles"]}>More Videos</h1>
            <ShowMoreVideos mediaType={mediaType} mediaId={mediaId} />
          </div>
          <section className={styles["yt-videos"]}>
            {Array.isArray(videoTrailers) && videoTrailers.length > 0 ? (
              videoTrailers.slice(0, 8).map((item) => (
                <div key={item.key}>
                  <iframe
                    src={`${YTLink}${item.key}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="no-referrer"
                    className={styles["yt-video"]}
                  ></iframe>
                </div>
              ))
            ) : (
              <p>No videos available</p>
            )}
          </section>
        </section>
      </main>

      <SimilarFilms mediaType={mediaType} mediaId={mediaId} />

      <section className={styles["section"]}>
        <div className={styles["top-titles"]}>
          <h1 className={styles["titles"]}>Images</h1>
          <ShowMoreImages mediaId={mediaId} mediaType={mediaType} />
        </div>
        <div className={styles["movie-images"]}>
          {movieImages !== undefined ? (
            movieImages.backdrops
              .slice(0, 8)
              .map((image) => (
                <Image
                  key={image.file_path}
                  src={img_url + image.file_path}
                  className={styles["movie-image"]}
                  width={100}
                  height={100}
                  alt="moviestuff image"
                />
              ))
          ) : (
            <div></div>
          )}
        </div>
      </section>

      <section className={styles["more-section"]}>
        <h3>
          {filmData.budget !== undefined
            ? `Budget: $${filmData.budget.toLocaleString()}`
            : "Budget: N/A"}
        </h3>
        <h3>
          {filmData.revenue !== undefined
            ? `Box Office: $${filmData.revenue.toLocaleString()}`
            : "Box Office: N/A"}
        </h3>
        <h3>
          Orignal Language:{" "}
          {filmData.orginalLanguage !== null
            ? `${
                filmData.orginalLanguage === "en"
                  ? "English"
                  : filmData.orginalLanguage
              }`
            : "N/A"}
        </h3>

        <div>
          <h3>Production Companies:</h3>
          <ul>
            {filmData.productionCompanies &&
              filmData.productionCompanies.map((company, index) => (
                <li key={index}>
                  {company.name !== null ? `${company.name}` : "N/A"}
                </li>
              ))}
          </ul>
        </div>
        <h3>
          {filmData.noSeasons
            ? `Number of Seasons: ${filmData.noSeasons}`
            : null}
        </h3>
        <h3>
          {filmData.noEpisodes
            ? `Number of Episodes: ${filmData.noEpisodes}`
            : null}
        </h3>
      </section>
    </nav>
  );
}

export default BottomSection;
