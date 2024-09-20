"use client";

import React, { useState, useEffect } from "react";
import styles from "./CastCrewSection.module.css";
import { getCreditsData } from "@/Fetches/TMDBFetches";
import { getFilmData } from "@/Fetches/TMDBFetches";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
import { enableScroll, disableScroll } from "@/Functions/Scroll";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";
const img_url = "https://image.tmdb.org/t/p/w500";

function CastCrew({ mediaId, mediaType }) {
  const [selected, setSelected] = useState("cast");
  const [crewList, setCrewList] = useState([]);
  const [castList, setCastList] = useState([]);
  const [filmData, setFilmData] = useState({});
  const [personDetails, setPersonDetails] = useState({});
  const [isActivated, setIsActvated] = useState(false);
  const [personDetailsKnownFor, setPersonDetailsKnownFor] = useState([]);
  const [personImages, setPersonImages] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleOverview = (event) => {
    event.stopPropagation();
    setIsExpanded(true);
  };

  useEffect(() => {
    const getCredits = async () => {
      const { crewList, castList } = await getCreditsData(mediaId, mediaType);
      setCastList(castList);
      setCrewList(crewList);
    };
    getCredits();
  }, [mediaId, mediaType]);

  useEffect(() => {
    const getData = async () => {
      const data = await getFilmData(mediaId, mediaType);
      setFilmData(data);
    };
    getData();
  }, [mediaId, mediaType]);

  const exitPerson = (e) => {
    e.preventDefault();
    setIsActvated(false);
    enableScroll();
  };

  async function getSearchResults(name) {
    try {
      const data = await fetch(
        `https://api.themoviedb.org/3/search/person?query=${name}&api_key=${apiKey}`
      );
      const { results } = await data.json();

      if (results && results.length > 0) {
        setPersonDetailsKnownFor(results[0].known_for);
      } else {
        setPersonDetailsKnownFor([]);
      }
    } catch (error) {
      console.log();
    }
  }

  async function getPersonImages(id) {
    try {
      const data = await fetch(
        `https://api.themoviedb.org/3/person/${id}/images?api_key=${apiKey}`
      );
      const { profiles } = await data.json();

      if (profiles && profiles.length > 0) {
        setPersonImages(profiles.slice(0, 9));
      } else {
        setPersonImages([]);
      }
    } catch (error) {
      console.log();
    }
  }

  const getPerson = async (id) => {
    const personURL = `https://api.themoviedb.org/3/person/${id}`;
    const movieURL = `https://api.themoviedb.org/3/person/${id}/movie_credits`;

    try {
      const responseOne = await fetch(`${personURL}?api_key=${apiKey}`);
      const responseTwo = await fetch(`${movieURL}?api_key=${apiKey}`);

      const dataOne = await responseOne.json();
      const dataTwo = await responseTwo.json();

      getSearchResults(dataOne.name);
      getPersonImages(dataOne.id);

      const personDetails = {
        name: dataOne.name,
        biography: dataOne.biography,
        profilePath: dataOne.profile_path
          ? img_url + dataOne.profile_path
          : null,
        knownForDep: dataOne.known_for_department,
        BirthDay: dataOne.birthday,
        movies: dataTwo.cast.slice(0, 12),
      };

      setPersonDetails(personDetails);
    } catch (error) {
      console.log(error);
    }
  };

  const personClicked = (id) => {
    setIsActvated(true);
    disableScroll();
    getPerson(id);
  };

  return (
    <>
      <section className={styles["cast-crew-section"]}>
        <nav className={styles["cast-crew-nav"]}>
          <button
            style={{
              backgroundColor: selected === "cast" ? "#007BFF" : "transparent",
            }}
            onClick={() => setSelected("cast")}
          >
            Cast
          </button>
          <button
            style={{
              backgroundColor: selected === "crew" ? "#007BFF" : "transparent",
            }}
            onClick={() => setSelected("crew")}
          >
            Crew
          </button>

          <button
            style={{
              backgroundColor: selected === "more" ? "#007BFF" : "transparent",
            }}
            onClick={() => setSelected("more")}
          >
            More
          </button>
        </nav>

        <section className={styles["results"]}>
          {selected === "cast" &&
            (castList && castList.length > 0 ? (
              castList.map((member) => (
                <div
                  key={member.id}
                  className={styles["result"]}
                  onClick={() => personClicked(member.id)}
                >
                  <img
                    src={member.profilePath}
                    height={35}
                    width={30}
                    alt="picture"
                  />
                  <div>
                    <h1>{member.name}</h1>
                    <h2>{member.character}</h2>
                  </div>
                </div>
              ))
            ) : (
              <h1 style={{ color: "white" }}>No Cast Found</h1>
            ))}

          {selected === "crew" &&
            (crewList && crewList.length > 0 ? (
              crewList.map((member) => (
                <div
                  key={member.id}
                  className={styles["result"]}
                  onClick={() => personClicked(member.id)}
                >
                  <img
                    src={member.profilePath}
                    height={35}
                    width={30}
                    alt="picture"
                  />
                  <div>
                    <h1>{member.name}</h1>
                  </div>
                </div>
              ))
            ) : (
              <h1 style={{ color: "white" }}>No Crew Found</h1>
            ))}

          {selected === "more" && (
            <div>
              <div className={styles["detail-bit"]}>
                <p className={styles["detail-title"]}>PRODUCTION COMPANIES</p>
                {filmData.productionCompanies &&
                filmData.productionCompanies.length > 0 ? (
                  filmData.productionCompanies.map((company) => (
                    <p className={styles["detail-content"]} key={company.name}>
                      {company.name}
                    </p>
                  ))
                ) : (
                  <div>No Results</div>
                )}
              </div>

              {mediaType === "movie" && (
                <div className={styles["detail-bit"]}>
                  <p className={styles["detail-title"]}>BUDGET</p>
                  {filmData.budget ? (
                    <p className={styles["detail-content"]}>
                      ${filmData.budget.toLocaleString()}
                    </p>
                  ) : (
                    <div>N/A</div>
                  )}
                </div>
              )}

              <div className={styles["detail-bit"]}>
                <p className={styles["detail-title"]}>ORIGINAL LANGUAGE</p>
                {filmData.orginalLanguage ? (
                  <p className={styles["detail-content"]}>
                    {filmData.orginalLanguage === "en"
                      ? "English"
                      : filmData.orginalLanguage}
                  </p>
                ) : (
                  <div>N/A</div>
                )}
              </div>

              {mediaType === "tv" && (
                <div className={styles["detail-bit"]}>
                  <p className={styles["detail-title"]}>NUMBER OF SEASONS</p>
                  {filmData.noSeasons ? (
                    <p className={styles["detail-content"]}>
                      {filmData.noSeasons}
                    </p>
                  ) : (
                    <div>N/A</div>
                  )}
                </div>
              )}

              {mediaType === "tv" && (
                <div className={styles["detail-bit"]}>
                  <p className={styles["detail-title"]}>NUMBER OF EPISODES</p>
                  {filmData.noEpisodes ? (
                    <p className={styles["detail-content"]}>
                      {filmData.noEpisodes}
                    </p>
                  ) : (
                    <div>N/A</div>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      </section>

      {isActivated && (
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
                  <h2>Birthday: {personDetails.BirthDay}</h2>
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
            </div>
          ) : (
            <div></div>
          )}
        </div>
      )}
    </>
  );
}

export default CastCrew;
