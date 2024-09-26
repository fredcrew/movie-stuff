"use client";

import React, { useState, useEffect } from "react";
import styles from "./seasonsInfo.module.css";
import { enableScroll, disableScroll } from "@/Functions/Scroll";
const img_url = "https://image.tmdb.org/t/p/w300";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function SeasonsInfo({ filmData }) {
  const [activated, setActivated] = useState(false);
  const [season, setSeason] = useState(null);

  const [isLargeScreen, setIsLargeScreen] = useState(false);

  useEffect(() => {
    const checkScreenWidth = () => {
      setIsLargeScreen(window.innerWidth > 900);
    };
    checkScreenWidth();
    window.addEventListener("resize", checkScreenWidth);
    return () => {
      window.removeEventListener("resize", checkScreenWidth);
    };
  }, []);

  const deactivateGenre = () => {
    enableScroll();
    setActivated(false);
  };

  const activateGenre = (index) => {
    disableScroll();
    setActivated(true);
    setSeason(index);
  };

  const chartData = filmData.seasons
    .filter((season) => season.season_number !== 0)
    .map((season) => ({
      season: `S:${season.season_number}`,
      rating: season.vote_average * 10,
    }));

  const data = season !== null ? filmData.seasons[season - 1] : null;

  return (
    <>
      <div className={styles["detail-bit"]}>
        <p className={styles["detail-title"]}>SEASONS</p>
        <div className={styles["detail-content"]}>
          {Array.from({ length: filmData.noSeasons }, (_, index) => (
            <p
              key={index}
              className={styles.ptag}
              onClick={() => activateGenre(index + 1)}
            >
              {index + 1}
            </p>
          ))}
        </div>
      </div>

      {activated && data && (
        <section className={styles["backdrop"]} onClick={deactivateGenre}>
          <section className={styles["info-all"]}>
            <h1>{data.name || "Season " + season}</h1>
            <div style={{ display: "flex" }}>
              <img src={img_url + data.poster_path} alt="Poster" />
              <p>{data.overview}</p>
            </div>

            <div style={{ marginTop: "20px" }}>
              <div className={styles["detail-bit"]}>
                <p className={styles["detail-title"]}>SCORE</p>
                <p className={styles["detail-content"]}>
                  {data.vote_average * 10}%
                </p>
              </div>

              <div className={styles["detail-bit"]}>
                <p className={styles["detail-title"]}>NUMBER OF EPISODES</p>
                <p className={styles["detail-content"]}>{data.episode_count}</p>
              </div>

              <div className={styles["detail-bit"]}>
                <p className={styles["detail-title"]}>AIR DATE</p>
                <p className={styles["detail-content"]}>{data.air_date}</p>
              </div>

              <div className={styles["detail-bit"]}>
                <p className={styles["detail-title"]}>SEASON</p>
                <p className={styles["detail-content"]}>{data.season_number}</p>
              </div>
            </div>

            <section style={{ marginBottom: "170px", marginTop: "40px" }}>
              <h1 style={{ fontSize: "20px" }}>Season Ratings</h1>
              <ResponsiveContainer
                width="98%"
                height={isLargeScreen ? 400 : 250}
              >
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="season"
                    tick={{ fontWeight: "bold", fontSize: 14, fill: "white" }}
                    label={{
                      value: "Season",
                      position: "insideBottomRight",
                      offset: -10,
                    }}
                  />
                  <YAxis
                    tick={{ fontWeight: "bold", fontSize: 14, fill: "white" }}
                    label={{
                      value: "Rating",

                      angle: -90,
                      position: "insideLeft",
                    }}
                  />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="rating"
                    stroke="#8884d8"
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </section>
          </section>
        </section>
      )}
    </>
  );
}

export default SeasonsInfo;
