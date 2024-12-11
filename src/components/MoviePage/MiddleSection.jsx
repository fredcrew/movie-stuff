import React from "react";
import { getMovieImages, getVideoTrailers } from "@/Fetches/TMDBFetches";
const YTLink = "https://www.youtube.com/embed/";
import styles from "./MiddleSection.module.css";
import CastCrew from "./CastCrewSection";
import SimilarFilms from "./SimilarFilms";
import PublicReviews from "./PublicReviews";
import { ShowMoreImages, ShowMoreVideos } from "./ShowMoreButtons";
import News from "./news";
const img_url = "https://image.tmdb.org/t/p/w300";

async function MiddleSection({
  mediaId,
  mediaType,
  filmData,
  videoTrailer,
  userData,
}) {
  const movieImages = await getMovieImages(mediaId, mediaType);
  const videoTrailers = await getVideoTrailers(mediaId, mediaType);

  return (
    <>
      <section className={styles["page"]}>
        {videoTrailer && (
          <iframe
            src={YTLink + videoTrailer + "?autoplay=1&mute=1&controls=1"}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="no-referrer"
            className={styles["movie-video"]}
          />
        )}

        <News title={filmData.title} />
      </section>

      <PublicReviews
        mediaId={mediaId}
        title={filmData.title || filmData.name}
      />

      <section className={styles["page"]}>
        <CastCrew mediaId={mediaId} mediaType={mediaType} />

        <SimilarFilms mediaId={mediaId} mediaType={mediaType} />

        <section className={styles["images-section"]}>
          <div className={styles["headers"]}>
            <button className={styles["heading"]}>Images</button>
            <ShowMoreImages mediaId={mediaId} mediaType={mediaType} />
          </div>
          <div className={styles["images-parent"]}>
            {movieImages !== undefined ? (
              movieImages.backdrops
                .slice(0, 8)
                .map((image) => (
                  <img
                    key={image.file_path}
                    src={img_url + image.file_path}
                    className={styles["movie-image"]}
                    alt="moviestuff image"
                  />
                ))
            ) : (
              <div></div>
            )}
          </div>
        </section>

        <section className={styles["videos-section"]}>
          <div className={styles["headers"]}>
            <button className={styles["heading"]}>Videos</button>
            <ShowMoreVideos mediaId={mediaId} mediaType={mediaType} />
          </div>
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
