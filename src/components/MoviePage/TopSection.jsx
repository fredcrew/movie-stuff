import React from "react";
import { getFilmBackdrop } from "./Fetches";
import { getCreditsData } from "@/Fetches/TMDBFetches";
import MovieStuffRatings from "./MovieStuffRating";
import styles from "./TopSection.module.css";
import Overview from "./Overview";
// import RatingSection from "./RatingSection";
import RatingSection from "./ratingSection/index";
import FilmRatings from "./FilmRatings";
import WatchListFunctions from "./WatchListFunctions";
import Genres from "./Genres";
import NumberReviews from "./NumberReviews";
import SeasonsInfo from "./seasonsInfo";
const YTLink = "https://www.youtube.com/embed/";

async function TopSection({
  mediaId,
  mediaType,
  filmData,
  videoTrailer,
  filmRatings,
  user,
}) {
  const filmBanner = await getFilmBackdrop(mediaId, mediaType);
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
                <MovieStuffRatings filmRatings={filmRatings} />{" "}
              </div>
            </div>
          </div>

          <div className={styles["large-screen-overview"]}>
            <Overview overview={filmData.overview} tagLine={filmData.tagLine} />
          </div>

          <WatchListFunctions
            mediaId={mediaId}
            mediaType={mediaType}
            title={filmData.title}
          />
        </div>
      </section>

      <div className={styles["small-screen-overview"]}>
        <Overview overview={filmData.overview} tagLine={filmData.tagLine} />
      </div>

      <div className={styles["large-screen-yt-video-section"]}>
        <section className={styles["details-section"]}>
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

            <NumberReviews filmRatings={filmRatings} />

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

        {mediaType === "tv" && <SeasonsInfo filmData={filmData} />}

        <iframe
          src={YTLink + videoTrailer + "?autoplay=1&mute=1&controls=1"}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="no-referrer"
          className={styles["movie-video"]}
        />
      </div>

      <nav className={styles["reviews-parent"]}>
        <div style={{ flex: 3 }}>
          <FilmRatings filmRatings={filmRatings} />
        </div>

        <div style={{ flex: 1.2, maxHeight: "100%" }}>
          <RatingSection
            mediaId={mediaId}
            mediaType={mediaType}
            genres={filmData.genres}
            releaseDate={filmData.releaseDate}
            runtime={mediaType === "movie" ? filmData.runtimeMins : 0}
            filmData={filmData}
          />
        </div>
      </nav>
    </div>
  );
}

export default TopSection;
