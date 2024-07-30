"use client";
import React, { useEffect, useState } from "react";
import styles from "./BottomSection.module.css";
import { getCreditsData } from "../../Fetches/TMDBFetches";
const apiKey = "bacf2fc34ab8b71db7949942e4b1d87f";
const img_url = "https://image.tmdb.org/t/p/w500";
import Image from "next/image";
import Link from "next/link";
import HandleClick from "@/Functions/HandleClick";

function CastCrewSection({ mediaId, mediaType }) {
  const [crewList, setCrewList] = useState([]);
  const [castList, setCastList] = useState([]);
  const [personDetailsKnownFor, setPersonDetailsKnownFor] = useState([]);
  const [personDetails, setPersonDetails] = useState("");
  const [showPersonDetails, setShowPersonDetails] = useState(false);
  const [selectedMember, setSelectedMember] = useState("");
  const [personName, setPersonName] = useState("");

  useEffect(() => {
    const getCredits = async () => {
      const { crewList, castList } = await getCreditsData(mediaId, mediaType);
      setCastList(castList);
      setCrewList(crewList);
    };
    getCredits();
  });

  useEffect(() => {
    async function getSearchResults() {
      try {
        const data = await fetch(
          `https://api.themoviedb.org/3/search/person?query=${personName}&api_key=${apiKey}`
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

    if (selectedMember) {
      getSearchResults();
    }
  }, [personName, selectedMember]);

  useEffect(() => {
    const personURL = `https://api.themoviedb.org/3/person/${selectedMember}`;

    async function getPerson() {
      try {
        const response = await fetch(`${personURL}?api_key=${apiKey}`);
        const data = await response.json();

        const personDetails = {
          name: data.name,
          biography: data.biography,
          profilePath: data.profile_path ? img_url + data.profile_path : null,
          knownForDep: data.known_for_department,
        };

        setPersonName(personDetails.name);

        setPersonDetails(personDetails);
      } catch (error) {
        console.log(error);
      }
    }
    if (selectedMember) {
      getPerson();
    }
  }, [selectedMember]);

  const disableScroll = () => {
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
    document.body.style.top = `-${scrollY}px`;
  };

  const enableScroll = () => {
    const scrollY = document.body.style.top;
    document.body.style.position = "";
    document.body.style.width = "";
    document.body.style.top = "";
    window.scrollTo(0, parseInt(scrollY || "0") * -1);
  };

  const handlePersonClick = (member) => {
    setShowPersonDetails(true);
    setSelectedMember(member.id);
    disableScroll();
  };

  const exitPerson = (e) => {
    e.preventDefault();
    setShowPersonDetails(false);
    enableScroll();
  };

  return (
    <>
      <section className={styles["cast-section-all"]}>
        <h1 className={styles["titles1"]}>The Cast</h1>
        <section className={styles["cast-section-main"]}>
          {castList.map((member) => (
            <a
              className={styles["castCrew-member"]}
              key={member.id}
              onClick={() => handlePersonClick(member)}
            >
              {member.profilePath && (
                <Image
                  src={member.profilePath}
                  className={styles["castCrew-photo"]}
                  width={100}
                  height={100}
                  alt="moviestuff"
                />
              )}
              <div className={styles["castCrew-details"]}>
                <h2 className={styles.name}>{member.name}</h2>
                <h2 className={styles.character}>{member.character}</h2>
              </div>
            </a>
          ))}
        </section>
        <h1 className={styles["titles1"]}>The Crew</h1>
        <section className={styles["cast-section-main"]}>
          {crewList.map((member) => (
            <a
              className={styles["castCrew-member"]}
              key={member.id}
              onClick={() => handlePersonClick(member)}
            >
              {member.profilePath && (
                <Image
                  src={member.profilePath}
                  className={styles["castCrew-photo"]}
                  width={100}
                  height={100}
                  alt="moviestuff"
                />
              )}
              <h1 className={styles["castCrew-details"]}>{member.name}</h1>
            </a>
          ))}
        </section>
      </section>
      {showPersonDetails && (
        <div className={styles["personBackdrop"]} onClick={exitPerson}>
          <div className={styles["person-details-main"]}>
            <button className={styles["exit-button"]} onClick={exitPerson}>
              X
            </button>
            <Image
              src={personDetails.profilePath}
              className={styles["person-photo"]}
              width={200}
              height={100}
              alt="moviestuff"
            />
            <div className={styles["person-details"]}>
              <h1 className={styles["person-name"]}>{personDetails.name}</h1>
              <h2 className={styles["person-knownfor"]}>
                {personDetails.knownForDep}
              </h2>
              <p className={styles["person-biography"]}>
                {personDetails.biography}
              </p>

              <section className={styles["person-known-for"]}>
                {personDetailsKnownFor.map((movie) => (
                  <Link
                    className={styles["person-movie"]}
                    key={movie.id}
                    href={{
                      pathname: "/MoviePage",
                      query: {
                        mediaId: movie.id,
                        mediaType: movie.title ? "movie" : "tv",
                      },
                    }}
                    onClick={() => HandleClick(movie.id)}
                  >
                    <Image
                      src={img_url + movie.poster_path}
                      className={styles["person-knownfor-poster"]}
                      width={200}
                      height={100}
                      alt="moviestuff"
                    />
                    <h2 className={styles["person-known-for-title"]}>
                      {movie.title ? movie.title : movie.name}
                    </h2>
                  </Link>
                ))}
              </section>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CastCrewSection;
