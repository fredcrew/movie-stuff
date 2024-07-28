import React from "react";
import styles from "./MiddleSection.module.css";
import { getCreditsData } from "../../Fetches/TMDBFetches";
import RatingSection from "./RatingSection";
import NoReviewsFilmRatings from "./NoReviewsFilmRatings";
import { getFilmData } from "../../Fetches/TMDBFetches";

async function MiddleSection({ mediaId, mediaType }) {
  const { crewList, castList } = await getCreditsData(mediaId, mediaType);
  const filmData = await getFilmData(mediaId, mediaType);

  return (
    <>
      <nav className={styles["section-row"]}>
        <section className={styles.block}>
          <section className={styles.movieInfo}>
            <div className={styles.detail}>
              <h3>Director</h3>
              <p>{crewList[0] ? crewList[0].name : "N/A"}</p>
            </div>

            <div className={styles.detail}>
              <h3>Producers</h3>
              <ul>
                {crewList.slice(1, 4).map((member, index) => (
                  <li key={index}>{member.name || "N/A"}</li>
                ))}
              </ul>
            </div>

            <div className={styles.detail}>
              <h3>Main Cast</h3>
              <ul>
                {castList.slice(0, 3).map((member, index) => (
                  <li key={index}>{member.name}</li>
                ))}
              </ul>
            </div>

            <div className={styles.detail}>
              <h3>Release Date</h3>
              <p>{filmData.releaseDate}</p>
            </div>

            <div className={styles.detail}>
              <h3>Number of reviews</h3>
              <NoReviewsFilmRatings mediaId={mediaId} />
            </div>
          </section>
        </section>

        <section className={styles.block}>
          <RatingSection mediaType={mediaType} mediaID={mediaId} />
        </section>
      </nav>
    </>
  );
}

export default MiddleSection;
