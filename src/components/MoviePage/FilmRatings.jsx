"use client";

import React, { useState, useEffect } from "react";
import { getFilmRatings } from "@/Fetches/MongoDBGets";
import Stars from "@/Functions/Stars";
import styles from "./FilmRatings.module.css";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

function FilmRatings({ mediaId }) {
  const [filmRatings, setFilmRatings] = useState(null);
  const [viewPieChart, setViewPieChart] = useState(false);
  const [pieChartData, setPieChartData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const ratings = await getFilmRatings(mediaId);
        setFilmRatings(ratings);
      } catch (error) {
        console.error("Error fetching film ratings:", error);
      }
    }

    fetchData();
  }, [mediaId]);

  const formatLabel = (label) => {
    return label
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/^./, (str) => str.toUpperCase());
  };

  useEffect(() => {
    if (filmRatings && filmRatings.SortedDescriptions) {
      const descriptions = filmRatings.SortedDescriptions.filter(
        (desc) => Object.values(desc)[0] > 0
      );

      const totalReviews = filmRatings.NumberReviews * 2;
      const otherAmount =
        totalReviews - descriptions.reduce((acc, desc) => acc + desc[1], 0);

      const hasOther = otherAmount > 0;

      const pieData = {
        labels: [
          ...descriptions.map((desc) => formatLabel(Object.keys(desc)[0])),
          ...(hasOther ? ["Other"] : []),
        ],
        datasets: [
          {
            data: [
              ...descriptions.map((desc) => Object.values(desc)[0]),
              ...(hasOther ? [otherAmount] : []),
            ],
            backgroundColor: [
              "mediumspringgreen",
              "lightslategrey",
              "tomato",
              "grey",
            ].slice(0, descriptions.length + (hasOther ? 1 : 0)),
            datalabels: {
              color: "darkslateblue",
              anchor: "end",
              align: "start",
            },
          },
        ],
      };

      setPieChartData(pieData);
    }
  }, [filmRatings]);

  const options = {
    plugins: {
      legend: {
        display: false,
      },
      datalabels: {
        display: true,
        color: "white",
        font: {
          weight: "bold",
          size: 17,
        },
        formatter: (value, ctx) => {
          const label = ctx.chart.data.labels[ctx.dataIndex];
          return `${label}`;
        },
      },
    },
  };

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

  return (
    <>
      <nav
        className={styles["film-ratings-section"]}
        onClick={() => {
          setViewPieChart(true);
          disableScroll();
        }}
      >
        {filmRatings && filmRatings.Story ? (
          <>
            <h1 className={styles["ratings-h1"]}>Movie Stuff Ratings</h1>
            <section className={styles.ratings}>
              <div className={styles.category}>
                <div className={styles["star-rating"]}>
                  <Stars
                    score={Math.round(filmRatings.Acting * 2) / 2}
                    size={1}
                    marginright={0}
                  />
                </div>
                <div className={styles["details"]}>
                  <h3 className={styles["category-name"]}>Acting</h3>
                  <h2 className={styles["category-rating"]}>
                    {Math.round(filmRatings.Acting * 20)}%
                  </h2>
                </div>
              </div>

              <div className={styles.category}>
                <div className={styles["star-rating"]}>
                  <Stars
                    score={Math.round(filmRatings.Story * 2) / 2}
                    size={1}
                    marginright={0}
                  />
                </div>
                <div className={styles["details"]}>
                  <h3 className={styles["category-name"]}>Story</h3>
                  <h2 className={styles["category-rating"]}>
                    {Math.round(filmRatings.Story * 20)}%
                  </h2>
                </div>
              </div>
            </section>

            <div className={styles["descriptions"]}>
              {filmRatings.SortedDescriptions.map((description, index) => {
                const label = Object.keys(description)[0];
                const formattedLabel = formatLabel(label);

                return <h1 key={index}>{formattedLabel}</h1>;
              })}
            </div>
            <h1 className={styles["view-chart-title"]}>View Pie Chart</h1>
          </>
        ) : (
          <div className={styles["no-reviews-title"]}>
            No Reviews, be the first!
          </div>
        )}
      </nav>

      {viewPieChart && (
        <div
          className={styles["backdrop"]}
          onClick={() => {
            setViewPieChart(false);
            enableScroll();
          }}
        >
          {" "}
          {pieChartData ? (
            <Pie
              data={pieChartData}
              options={options}
              className={styles["pie-chart"]}
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <div>Loading...</div>
          )}
        </div>
      )}
    </>
  );
}

export default FilmRatings;
