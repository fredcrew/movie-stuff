"use client";
import React, { useState, useEffect } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { getFilmRatings } from "../Fetches/MongoDBGets";
import Stars from "./Stars";
import styles from "../components/MoviePage/TopSection.module.css";

ChartJS.register(ArcElement, Tooltip, Legend, ChartDataLabels);

function PieChart({ mediaId }) {
  const [filmRatings, setFilmRatings] = useState(null);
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

      const pieData = {
        labels: [
          ...descriptions.map((desc) => formatLabel(Object.keys(desc)[0])),
          "Other",
        ],
        datasets: [
          {
            data: [
              ...descriptions.map((desc) => Object.values(desc)[0]),
              otherAmount,
            ],
            backgroundColor: [
              "mediumspringgreen",
              "lightslategrey",
              "tomato",
              "grey",
            ].slice(0, descriptions.length + 1),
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
          size: 14,
        },
        formatter: (value, ctx) => {
          const label = ctx.chart.data.labels[ctx.dataIndex];
          return `${label}`;
        },
      },
    },
  };

  return (
    <section className={styles.block}>
      {filmRatings && filmRatings.Story ? (
        <section className={styles["ratings-display"]}>
          <section className={styles["all-categories"]}>
            <div className={styles.category}>
              <div className={styles["star-rating"]}>
                <Stars
                  score={Math.round(parseFloat(filmRatings.Acting) * 2) / 2}
                  size={1}
                  marginright={0}
                />
                <h2 className={styles["category-rating"]}>
                  {Math.round(parseFloat(filmRatings.Acting) * 20)}%
                </h2>
              </div>
              <h3 className={styles["category-name"]}>Acting</h3>
            </div>

            <div className={styles.category}>
              <div className={styles["star-rating"]}>
                <Stars
                  score={Math.round(parseFloat(filmRatings.Story) * 2) / 2}
                  size={1}
                  marginright={0}
                />
                <h2 className={styles["category-rating"]}>
                  {Math.round(parseFloat(filmRatings.Story) * 20)}%
                </h2>
              </div>
              <h3 className={styles["category-name"]}>Story</h3>
            </div>

            <div className={styles.category}>
              <div className={styles["star-rating"]}>
                <Stars
                  score={Math.round(parseFloat(filmRatings.Directing) * 2) / 2}
                  size={1}
                  marginright={0}
                />
                <h2 className={styles["category-rating"]}>
                  {Math.round(parseFloat(filmRatings.Directing) * 20)}%
                </h2>
              </div>
              <h3 className={styles["category-name"]}>Directing</h3>
            </div>
          </section>
          <section className={styles["pie-chart-section"]}>
            {pieChartData ? (
              <Pie data={pieChartData} options={options} />
            ) : (
              <div>Loading...</div>
            )}
          </section>
        </section>
      ) : (
        <div>No Reviews, be the first</div>
      )}
    </section>
  );
}

export default PieChart;
