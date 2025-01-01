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

function FavCategories({ friendData }) {
  const [isActive, setIsActive] = useState(false);

  const exitRating = () => {
    setIsActive(false);
    enableScroll();
  };

  const formattedData = friendData.topCategories.map((item) => ({
    category: item.description,
    Percentage: parseFloat(item.percentage),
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
        <h1>MOST POPULAR DESCRIPTION</h1>
        {friendData.topCategories.length > 0 ? (
          <p>
            {friendData.topCategories[0].description} -{" "}
            {friendData.topCategories[0].percentage}%
          </p>
        ) : (
          <p>No results</p>
        )}
      </div>

      {isActive && (
        <section className="backdrop" onClick={exitRating}>
          <div className="barchart-view" onClick={(e) => e.stopPropagation()}>
            <ResponsiveContainer width="90%" height="100%">
              <BarChart data={formattedData}>
                <XAxis
                  dataKey="category"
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

export default FavCategories;
