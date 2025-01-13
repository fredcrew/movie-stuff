"use client";
import React, { useEffect, useState } from "react";
import styles from "./statsPage.module.css";
import TopBar from "./topBar";
const imageURL = "https://image.tmdb.org/t/p/w92";
import BottomStats from "./bottomStats";

function StatsPage() {
  const [data, setData] = useState({});
  const [selectedPerson, setSelectedPerson] = useState(null);

  useEffect(() => {
    const getData = async () => {
      const response = await fetch("/api/getStatsDetails");

      if (response.ok) {
        const {
          topPeople,
          byYear,
          byMonth,
          user,
          total,
          averageWeek,
          byWeek,
          mostHighRatedGenres,
          mostWGenres,
          byReleaseYear,
        } = await response.json();
        setData({
          topPeople,
          byYear,
          byMonth,
          user,
          total,
          averageWeek,
          byWeek,
          mostHighRatedGenres,
          mostWGenres,
          byReleaseYear,
        });
      } else {
        console.error("Failed to fetch stats data");
      }
    };

    getData();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        selectedPerson &&
        !event.target.closest(`.${styles.person}`) &&
        !event.target.closest(`.${styles.menu}`)
      ) {
        setSelectedPerson(null);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [selectedPerson]);

  if (!data) return;

  const handlePersonClick = (name) => {
    setSelectedPerson(name === selectedPerson ? null : name);
  };

  return (
    <>
      <main className={styles["main"]}>
        <TopBar data={data} />

        <div className={styles["whole-main"]}>
          <section className={styles["cast-crew"]}>
            <div className={styles["section"]}>
              <h1 className={styles["title"]}>Most Watched Actors</h1>
              <div className={styles["people"]}>
                {data.topPeople &&
                  Array.isArray(data.topPeople.topCast) &&
                  data.topPeople.topCast.map((person, index) => (
                    <div
                      key={index}
                      className={`${styles["person"]} ${
                        selectedPerson === person.name ? styles["selected"] : ""
                      }`}
                      onClick={() => handlePersonClick(person.name)}
                    >
                      <img
                        src={imageURL + person.profile_path}
                        alt={person.name + "image"}
                        className={styles["person-image"]}
                      />
                      <h2>{person.name}</h2>
                      <h3>{person.count}</h3>
                      {selectedPerson === person.name && (
                        <div className={`${styles["menu"]} ${styles.show}`}>
                          <div className={styles["person-menu"]}>
                            <img
                              src={imageURL + person.profile_path}
                              className={styles["person-image"]}
                              alt="person image"
                            />
                            <h2>{person.name}</h2>
                            <h3>{person.count}</h3>
                          </div>
                          <div className={styles["images"]}>
                            {person.posterPaths.map((poster, idx) => (
                              <img
                                key={idx}
                                src={imageURL + poster}
                                alt=""
                                className={styles["poster"]}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            <div className={styles["section"]}>
              <h1 className={styles["title"]}>Most Popular Directors</h1>
              <div className={styles["people"]}>
                {data.topPeople &&
                  Array.isArray(data.topPeople.topDirectors) &&
                  data.topPeople.topDirectors.map((person, index) => (
                    <div
                      key={index}
                      className={`${styles["person"]} ${
                        selectedPerson === person.name ? styles["selected"] : ""
                      }`}
                      onClick={() => handlePersonClick(person.name)}
                    >
                      <img
                        src={imageURL + person.profile_path}
                        alt={person.name + "image"}
                        className={styles["person-image"]}
                      />
                      <h2>{person.name}</h2>
                      <h3>{person.count}</h3>
                      {selectedPerson === person.name && (
                        <div className={`${styles["menu"]} ${styles.show}`}>
                          <img
                            src={imageURL + person.profile_path}
                            className={styles["person-image"]}
                            alt="person image"
                          />
                          <h2>{person.name}</h2>
                          <h3>{person.count}</h3>
                          <div className={styles["images"]}>
                            {person.posterPaths.map((poster, idx) => (
                              <img
                                key={idx}
                                src={imageURL + poster}
                                alt=""
                                className={styles["poster"]}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          </section>

          <BottomStats data={data} />
        </div>
      </main>
    </>
  );
}

export default StatsPage;
