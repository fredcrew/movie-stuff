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

function FavYears({ friendData }) {
  const [isActive, setIsActive] = useState(false);

  const exitRating = () => {
    setIsActive(false);
    enableScroll();
  };

  const newData = friendData.topYears.slice(0, 4).map((item) => ({
    Percentage: parseFloat(item.percentage),
    label: item.year + "0s",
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
        <h1>MOST POPULAR DECADE</h1>
        {friendData.topYears.length > 0 ? (
          <p>
            {friendData.topYears[0].year}0s -{" "}
            {friendData.topYears[0].percentage}%
          </p>
        ) : (
          <p>No results</p>
        )}
      </div>

      {isActive && (
        <section className="backdrop" onClick={exitRating}>
          <div className="barchart-view">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={newData}>
                <XAxis
                  dataKey="label"
                  tick={{ fontWeight: "bold", fontSize: 14, fill: "white" }}
                />
                <YAxis
                  tick={{ fontWeight: "bold", fontSize: 14, fill: "white" }}
                />
                <Tooltip />
                <Legend />
                <Bar dataKey="Percentage" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}
    </>
  );
}

export default FavYears;
