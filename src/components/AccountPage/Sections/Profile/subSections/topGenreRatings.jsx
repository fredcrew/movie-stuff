import React, { useState } from "react";
import styles from "../Profile.module.css";
import { disableScroll, enableScroll } from "@/Functions/Scroll";
import "./favGenres.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function FavGenresRatings({ friendData }) {
  const [isActive, setIsActive] = useState(false);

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
  };

  const exitRating = () => {
    setIsActive(false);
    enableScroll();
  };

  const formattedData = friendData.topGenreRatings.map((item) => ({
    ...item,
    genreName: genreNames[item.genre],
    Percentage: item.averageRating,
  }));

  return (
    <>
      <div
        className={styles["detail"]}
        style={{ cursor: "pointer" }}
        onClick={() => {
          setIsActive(true);
          disableScroll();
        }}
      >
        <h1>HIGHEST RATED GENRE</h1>
        {friendData.topGenreRatings.length > 0 ? (
          <p>
            {genreNames[friendData.topGenreRatings[0].genre]} -{" "}
            {friendData.topGenreRatings[0].averageRating}%
          </p>
        ) : (
          <p>No results</p>
        )}
      </div>

      {isActive && (
        <section className="backdrop" onClick={exitRating}>
          <div className="barchart-view" onClick={(e) => e.stopPropagation()}>
            <ResponsiveContainer width="90%" height="75%">
              <BarChart data={formattedData}>
                <XAxis
                  dataKey="genreName"
                  tick={{ fontWeight: "bold", fontSize: 11, fill: "white" }}
                />
                <YAxis
                  tick={{ fontWeight: "bold", fontSize: 14, fill: "white" }}
                />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="Percentage"
                  fill="#82ca9d"
                  radius={[10, 10, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}
    </>
  );
}

export default FavGenresRatings;
