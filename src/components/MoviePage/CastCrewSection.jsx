"use client";

import React, { useState, useEffect } from "react";
import styles from "./CastCrewSection.module.css";
import { getCreditsData } from "@/Fetches/TMDBFetches";
import { getFilmData } from "@/Fetches/TMDBFetches";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
import { disableScroll } from "@/Functions/Scroll";
import PersonDetails from "./PersonDetails";
const img_url = "https://image.tmdb.org/t/p/w500";

function CastCrew({ mediaId, mediaType }) {
  const [crewList, setCrewList] = useState([]);
  const [castList, setCastList] = useState([]);
  const [filmData, setFilmData] = useState({});
  const [personDetails, setPersonDetails] = useState({});
  const [isActivated, setIsActivated] = useState(false);
  const [personDetailsKnownFor, setPersonDetailsKnownFor] = useState([]);
  const [personImages, setPersonImages] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [activeTab, setActiveTab] = useState("cast");

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 900);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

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
    878: "Sci-Fi",
    10770: "TV Movie",
    53: "Thriller",
    10752: "War",
    37: "Western",
    10759: "Action & Advent",
    10762: "Kids",
    10763: "News",
    10764: "Reality",
    10765: "Sci-Fi & Fantasy",
    10766: "Soap",
    10767: "Talk",
    10768: "War & Politics",
  };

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

      const genres = {};
      let numberCredits = 0;
      let totalRating = 0;
      let latestFilm = null;

      const today = new Date();

      dataTwo.cast.forEach((film) => {
        numberCredits += 1;
        totalRating += film.vote_average;
        film.genre_ids.forEach((genre) => {
          if (genres[genreNames[genre]]) {
            genres[genreNames[genre]] += 1;
          } else {
            genres[genreNames[genre]] = 1;
          }
        });
        const filmReleaseDate = new Date(film.release_date);
        if (filmReleaseDate <= today) {
          if (
            !latestFilm ||
            filmReleaseDate > new Date(latestFilm.release_date)
          ) {
            latestFilm = film;
          }
        }
      });

      const sortedGenres = Object.entries(genres).sort((a, b) => b[1] - a[1]);

      const personDetails = {
        name: dataOne.name,
        biography: dataOne.biography,
        profilePath: dataOne.profile_path
          ? img_url + dataOne.profile_path
          : null,
        knownForDep: dataOne.known_for_department,
        BirthDay: dataOne.birthday,
        movies: dataTwo.cast.filter((movie) => movie.poster_path).slice(0, 12),
        genres: sortedGenres.slice(0, 7),
        numberCredits,
        averageRating: totalRating / numberCredits,
        latest: latestFilm.title,
      };

      setPersonDetails(personDetails);
    } catch (error) {
      console.log(error);
    }
  };

  const personClicked = (id) => {
    setIsActivated(true);
    disableScroll();
    getPerson(id);
  };

  return (
    <>
      {isSmallScreen ? (
        <section className={styles["cast-crew-section"]}>
          <nav className={styles["cast-crew-nav"]}>
            <button
              style={{
                backgroundColor:
                  activeTab === "cast" ? "#007BFF" : "transparent",
              }}
              onClick={() => setActiveTab("cast")}
            >
              Cast
            </button>
            <button
              style={{
                backgroundColor:
                  activeTab === "crew" ? "#007BFF" : "transparent",
              }}
              onClick={() => setActiveTab("crew")}
            >
              Crew
            </button>
          </nav>

          <section className={styles["results"]}>
            {activeTab === "cast" &&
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

            {activeTab === "crew" &&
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
          </section>
        </section>
      ) : (
        <section className={styles["cast-crew-section"]}>
          <nav className={styles["cast-crew-nav"]}>
            <button className={styles["heading"]}>Cast</button>
            <button className={styles["heading"]}>Crew</button>
          </nav>

          <section className={styles["results"]}>
            <div className={styles["column"]}>
              {castList && castList.length > 0 ? (
                castList.map((member) => (
                  <div
                    key={member.id}
                    className={styles["result"]}
                    onClick={() => personClicked(member.id)}
                  >
                    <img
                      src={member.profilePath}
                      height={45}
                      width={39}
                      alt="picture"
                    />
                    <div style={{ marginLeft: "10px" }}>
                      <h1>{member.name}</h1>
                      <h2>{member.character}</h2>
                    </div>
                  </div>
                ))
              ) : (
                <h1 style={{ color: "white" }}>No Cast Found</h1>
              )}
            </div>

            <div className={styles["column"]}>
              {crewList && crewList.length > 0 ? (
                crewList.map((member) => (
                  <div
                    key={member.id}
                    style={{ justifyContent: "flex-end" }}
                    className={styles["result"]}
                    onClick={() => personClicked(member.id)}
                  >
                    <div style={{ marginRight: "10px" }}>
                      <h1>{member.name}</h1>
                    </div>
                    <img
                      src={member.profilePath}
                      height={45}
                      width={39}
                      alt="picture"
                    />
                  </div>
                ))
              ) : (
                <h1 style={{ color: "white" }}>No Crew Found</h1>
              )}
            </div>
          </section>
        </section>
      )}

      <button
        className={styles["heading"]}
        style={{ marginTop: "40px", width: "25%" }}
      >
        More
      </button>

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
              <div style={{ color: "darkgrey" }}>N/A</div>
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
              <p className={styles["detail-content"]}>{filmData.noSeasons}</p>
            ) : (
              <div>N/A</div>
            )}
          </div>
        )}

        {mediaType === "tv" && (
          <div className={styles["detail-bit"]}>
            <p className={styles["detail-title"]}>NUMBER OF EPISODES</p>
            {filmData.noEpisodes ? (
              <p className={styles["detail-content"]}>{filmData.noEpisodes}</p>
            ) : (
              <div>N/A</div>
            )}
          </div>
        )}
      </div>

      {isActivated && (
        <PersonDetails
          personDetails={personDetails}
          personDetailsKnownFor={personDetailsKnownFor}
          personImages={personImages}
          isExpanded={isExpanded}
          setIsExpanded={setIsExpanded}
          isActivated={isActivated}
          setIsActivated={setIsActivated}
        />
      )}
    </>
  );
}

export default CastCrew;
