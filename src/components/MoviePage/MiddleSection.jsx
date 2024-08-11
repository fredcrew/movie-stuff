import React from "react";
import {
  getFilmData,
  getVideoTrailer,
  getMovieImages,
  getVideoTrailers,
} from "@/Fetches/TMDBFetches";
import { fetchMovieNews } from "@/Fetches/NewsFetch";
import Image from "next/image";
const YTLink = "https://www.youtube.com/embed/";
import styles from "./MiddleSection.module.css";
import CastCrew from "./CastCrewSection";
import SimilarFilms from "./SimilarFilms";
import PublicReviews from "./PublicReviews";
const img_url = "https://image.tmdb.org/t/p/w500";

async function MiddleSection({ mediaId, mediaType }) {
  const filmData = await getFilmData(mediaId, mediaType);
  const news = await fetchMovieNews(filmData.title);
  const videoTrailer = await getVideoTrailer(mediaId, mediaType);
  const movieImages = await getMovieImages(mediaId, mediaType);
  const videoTrailers = await getVideoTrailers(mediaId, mediaType);

  return (
    <>
      <section className={styles["page"]}>
        <iframe
          src={YTLink + videoTrailer + "?autoplay=1&mute=1&controls=1"}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="no-referrer"
          className={styles["movie-video"]}
        ></iframe>

        <section className={styles["recent-news-section"]}>
          <h1>Related News</h1>
          <div className={styles["recent-news-parent"]}>
            {news &&
              news.slice(0, 3).map((single, index) => (
                <div className={styles["recent-news"]} key={index}>
                  <img
                    src={single.urlToImage}
                    height={120}
                    width={170}
                    alt="Recent News"
                  />
                  <p>{single.description}</p>
                </div>
              ))}
          </div>
        </section>
      </section>

      <PublicReviews mediaId={mediaId} />

      <section className={styles["page"]}>
        <CastCrew mediaId={mediaId} mediaType={mediaType} />

        <SimilarFilms mediaId={mediaId} mediaType={mediaType} />

        <section className={styles["images-section"]}>
          <h1>Images </h1>
          <div className={styles["images-parent"]}>
            {movieImages !== undefined ? (
              movieImages.backdrops
                .slice(0, 8)
                .map((image) => (
                  <Image
                    key={image.file_path}
                    src={img_url + image.file_path}
                    className={styles["movie-image"]}
                    width={200}
                    height={100}
                    alt="moviestuff image"
                  />
                ))
            ) : (
              <div></div>
            )}
          </div>
        </section>

        <section className={styles["videos-section"]}>
          <h1>Videos</h1>
          <div className={styles["videos-parent"]}>
            {Array.isArray(videoTrailers) && videoTrailers.length > 0 ? (
              videoTrailers.slice(0, 7).map((item) => (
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
          </div>
        </section>
      </section>
    </>
  );
}
export default MiddleSection;
