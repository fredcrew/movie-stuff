import React from "react";
import { getFilmBackdrop } from "./Fetches";
import {
  getFilmData,
  getVideoTrailer,
  getCreditsData,
} from "@/Fetches/TMDBFetches";
import MovieStuffRatings from "./MovieStuffRating";
import styles from "./TopSection.module.css";
import Overview from "./Overview";
import RatingSection from "./RatingSection";
import FilmRatings from "./FilmRatings";
import WatchListFunctions from "./WatchListFunctions";
import Genres from "./Genres";
import NumberReviews from "./NumberReviews";
import SeasonsInfo from "./seasonsInfo";
const YTLink = "https://www.youtube.com/embed/";

async function TopSection({ mediaId, mediaType }) {
  const filmBanner = await getFilmBackdrop(mediaId, mediaType);
  const filmData = await getFilmData(mediaId, mediaType);
  const videoTrailer = await getVideoTrailer(mediaId, mediaType);
  const credits = await getCreditsData(mediaId, mediaType);

  return (
    <div className={styles["movie-page"]}>
      {filmBanner && (
        <img src={filmBanner} alt="film Banner" className={styles.banner} />
      )}

      <section className={styles["poster-section"]}>
        <img
          src={filmData.poster}
          className={styles.poster}
          alt="movie poster"
        />

        <div className={styles["top-details"]}>
          <div>
            <h1 className={styles["top-title"]}>{filmData.title}</h1>
            <div className={styles["year-director"]}>
              <span>
                {filmData.releaseDate
                  ? filmData.releaseDate.slice(0, 4)
                  : filmData.firstAirDate.slice(0, 4)}
              </span>{" "}
              <span>•</span> <span>{credits.director.name}</span>
            </div>
          </div>
          <div className={styles["details-grid"]}>
            <div className={styles["score-item"]}>
              <h2 className={styles["score-title"]}>External</h2>
              <div>
                <img
                  src={
                    filmData.rating > 75
                      ? "/bestScore.png"
                      : filmData.rating < 50
                      ? "/worstScore.png"
                      : "/mediumScore.png"
                  }
                  alt="popcornBucket"
                  className={styles["bucket"]}
                  style={{
                    width:
                      filmData.rating > 75
                        ? "38px"
                        : filmData.rating <= 50
                        ? "40px"
                        : "30px",
                    bottom:
                      filmData.rating > 75
                        ? "6px"
                        : filmData.rating <= 50
                        ? "4px"
                        : "",
                  }}
                />
                <p className={styles["score-value"]}>{filmData.rating}%</p>
              </div>{" "}
            </div>
            <div className={styles["score-item"]}>
              <h2 className={styles["score-title"]}>Movie Stuff</h2>
              <div>
                <img
                  src={
                    filmData.rating > 75
                      ? "/bestScore.png"
                      : filmData.rating < 50
                      ? "/worstScore.png"
                      : "/mediumScore.png"
                  }
                  alt="Bucket"
                  className={styles["bucket"]}
                  style={{
                    width:
                      filmData.rating > 75
                        ? "38px"
                        : filmData.rating <= 50
                        ? "40px"
                        : "30px",
                    bottom:
                      filmData.rating > 75
                        ? "6px"
                        : filmData.rating <= 50
                        ? "4px"
                        : "",
                  }}
                />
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
          <div className={styles["details"]}>
            <div className={styles["detail-bit"]}>
              <p className={styles["detail-title"]}>DIRECTOR</p>
              <p className={styles["detail-content"]}>
                {credits.director.name}
              </p>
            </div>

            {mediaType === "movie" && (
              <div className={styles["detail-bit"]}>
                <p className={styles["detail-title"]}>RUNTIME</p>
                <p className={styles["detail-content"]}>{filmData.runtime}</p>
              </div>
            )}

            <div className={styles["detail-bit"]}>
              <p className={styles["detail-title"]}>RELEASE DATE</p>
              <p className={styles["detail-content"]}>
                {filmData.releaseDate
                  ? filmData.releaseDate
                  : filmData.firstAirDate}
              </p>
            </div>

            <NumberReviews mediaId={mediaId} />

            {mediaType === "movie" && (
              <div className={styles["detail-bit"]}>
                <p className={styles["detail-title"]}>BOX OFFICE</p>
                <p className={styles["detail-content"]}>
                  $
                  {(
                    Math.round(filmData.revenue / 100000) * 100000
                  ).toLocaleString()}
                </p>
              </div>
            )}
            <Genres
              genres={filmData.genres}
              mediaType={mediaType ? mediaType : null}
            />
          </div>
        </section>

        <SeasonsInfo
          mediaId={mediaId}
          mediaType={mediaType}
          filmData={filmData}
        />

        <iframe
          src={YTLink + videoTrailer + "?autoplay=1&mute=1&controls=1"}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="no-referrer"
          className={styles["movie-video"]}
        />
      </div>

      <FilmRatings mediaId={mediaId} mediaType={mediaType} />

      <RatingSection
        mediaId={mediaId}
        mediaType={mediaType}
        genres={filmData.genres}
        releaseDate={filmData.releaseDate}
        runtime={mediaType === "movie" ? filmData.runtimeMins : 0}
      />
    </div>
  );
}

export default TopSection;
