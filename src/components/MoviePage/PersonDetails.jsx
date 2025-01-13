import React from "react";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";
import styles from "./CastCrewSection.module.css";
const img_url = "https://image.tmdb.org/t/p/w500";
import { enableScroll } from "@/Functions/Scroll";
import {
  BarChart,
  Bar,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  XAxis,
} from "recharts";

function PersonDetails({
  personDetails,
  personDetailsKnownFor,
  personImages,
  isExpanded,
  setIsExpanded,
  setIsActivated,
}) {
  const toggleOverview = (event) => {
    event.stopPropagation();
    setIsExpanded(true);
  };

  const exitPerson = (e) => {
    e.preventDefault();
    setIsActivated(false);
    enableScroll();
  };

  return (
    <div className={styles["person-backdrop"]} onClick={exitPerson}>
      {personDetails && personDetails.profilePath ? (
        <div className={styles["person"]}>
          <div className={styles["person-top"]}>
            <img
              src={personDetails.profilePath}
              className={styles["person-image"]}
            />
            <div className={styles["person-info"]}>
              <h1>{personDetails.name}</h1>
              <h2>
                {personDetails.knownForDep === "Acting"
                  ? "Actor"
                  : personDetails.knownForDep}
              </h2>
              <h2>Birth Year: {personDetails.BirthDay.slice(0, 4)}</h2>
              <h2>Number of Credits: {personDetails.numberCredits}</h2>
              <h2>
                Average Rating: {(personDetails.averageRating * 10).toFixed(0)}%
              </h2>
              <h2>Latest: {personDetails.latest}</h2>
            </div>
          </div>
          <div className={styles["person-overview"]}>
            <h1>About</h1>
            <div
              className={`${styles["biography-main"]} ${
                isExpanded ? styles.expanded : ""
              }`}
            >
              <p onClick={toggleOverview}>{personDetails.biography}</p>
              <div
                className={styles["fade-overlay"]}
                style={{ display: isExpanded ? "none" : "none" }}
              ></div>
            </div>
          </div>

          <div className={styles["person-films-section"]}>
            <h1>Known For</h1>
            <div className={styles["person-films"]}>
              {personDetailsKnownFor && personDetailsKnownFor.length > 0 ? (
                personDetailsKnownFor.map((movie) => (
                  <Link
                    key={movie.id}
                    href={{
                      pathname: "/MoviePage",
                      query: {
                        mediaId: movie.id,
                        mediaType: "movie",
                      },
                    }}
                  >
                    <img
                      src={img_url + movie.poster_path}
                      alt="known for film"
                      className={styles["person-films-image"]}
                      onClick={(e) => {
                        HandleClick(movie.poster_path);
                        e.stopPropagation();
                      }}
                    />
                  </Link>
                ))
              ) : (
                <div style={{ color: "white" }}>No Results</div>
              )}
            </div>
          </div>

          <div className={styles["person-films-section"]}>
            <h1>Movie Credits</h1>
            <div className={styles["person-films"]}>
              {personDetails.movies && personDetails.movies.length > 0 ? (
                personDetails.movies.map((movie) => (
                  <Link
                    key={movie.poster_path}
                    href={{
                      pathname: "/MoviePage",
                      query: {
                        mediaId: movie.id,
                        mediaType: "movie",
                      },
                    }}
                  >
                    <img
                      src={img_url + movie.poster_path}
                      alt="known for film"
                      className={styles["person-films-image"]}
                      onClick={(e) => {
                        HandleClick(movie.poster_path);
                        e.stopPropagation();
                      }}
                    />
                  </Link>
                ))
              ) : (
                <div style={{ color: "white" }}>No Results</div>
              )}
            </div>
          </div>

          <div className={styles["person-films-section"]}>
            <h1>Images</h1>
            <div className={styles["person-films"]}>
              {personImages && personImages.length > 0 ? (
                personImages.map((image) => (
                  <img
                    src={img_url + image.file_path}
                    alt="known for film"
                    key={image.file_path}
                    className={styles["person-films-image"]}
                  />
                ))
              ) : (
                <div style={{ color: "white" }}>No Results</div>
              )}
            </div>
          </div>

          <div
            className={styles["genres-section"]}
            onClick={(e) => e.stopPropagation()}
          >
            <h1 style={{ marginTop: "30px" }}>Credits By Genre</h1>
            <ResponsiveContainer
              width="100%"
              height={350}
              onClick={(e) => e.stopPropagation()}
            >
              <BarChart
                data={personDetails.genres}
                margin={{ top: 20, right: 0, left: 0, bottom: 0 }}
                barCategoryGap="1%"
              >
                <Tooltip />
                <XAxis dataKey="0" />
                <Bar dataKey="1" fill="#8884d8" radius={[10, 10, 0, 0]}>
                  <LabelList dataKey="1" position="top" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div></div>
      )}
    </div>
  );
}

export default PersonDetails;
