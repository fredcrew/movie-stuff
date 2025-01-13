import React from "react";
import styles from "./statsPage.module.css";
import {
  BarChart,
  Bar,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  XAxis,
  YAxis,
} from "recharts";

function BottomStats({ data }) {
  return (
    <>
      <section className={styles["by-month"]}>
        <h1 className={styles["title"]}>By Month</h1>
        <div className={styles["months"]}>
          {data.byMonth &&
            Array.isArray(data.byMonth) &&
            data.byMonth.map((month, index) => (
              <div key={index} className={styles["month"]}>
                <h1>{month.month.slice(0, 6)}</h1>
                <h2>{month.count}</h2>
              </div>
            ))}
        </div>
        <ResponsiveContainer width="100%" height={150}>
          <BarChart
            data={data.byMonth}
            margin={{ top: 40, right: 0, left: 0, bottom: 0 }}
            barCategoryGap="1%"
          >
            <Tooltip />
            <XAxis
              dataKey="month"
              tickFormatter={(month) => month.slice(0, 2)}
            />
            <Bar dataKey="count" fill="#8884d8" radius={[10, 10, 0, 0]}>
              <LabelList dataKey="count" position="top" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </section>

      <section className={styles["by-week"]}>
        <h1 className={styles["title"]}>By Week</h1>

        <ResponsiveContainer width="100%" height={150}>
          <BarChart
            data={data.byWeek}
            margin={{ top: 20, right: 0, left: 0, bottom: 0 }}
            barCategoryGap="1%"
          >
            <Tooltip />
            <Bar dataKey="count" fill="#8884d8" radius={[10, 10, 0, 0]}>
              <LabelList dataKey="count" position="top" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </section>

      <section className={styles["cast-crew"]}>
        <section className={styles["by-week"]}>
          <h1 className={styles["title"]}>Highest Rated Genres</h1>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={data.mostHighRatedGenres}
              layout="vertical"
              margin={{ top: 20, right: 0, left: 0, bottom: 0 }}
              barCategoryGap="1%"
            >
              <defs>
                <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#56ab2f" />
                  <stop offset="100%" stopColor="#a8e063" />
                </linearGradient>
              </defs>
              <XAxis type="number" tick={{ fontSize: 12 }} domain={[0, 5]} />
              <YAxis dataKey="genre" type="category" tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar
                dataKey="averageRating"
                fill="url(#greenGradient)"
                radius={[0, 5, 5, 0]}
              >
                <LabelList
                  dataKey="averageRating"
                  position="right"
                  formatter={(val) => val.toFixed(1)}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </section>

        <section className={styles["by-week"]}>
          <h1 className={styles["title"]}>Most Watched Genres</h1>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={data.mostWGenres}
              layout="vertical"
              margin={{ top: 20, right: 0, left: 0, bottom: 0 }}
              barCategoryGap="1%"
            >
              <defs>
                <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#56ab2f" />
                  <stop offset="100%" stopColor="#a8e063" />
                </linearGradient>
              </defs>
              <XAxis type="number" tick={{ fontSize: 12 }} domain={[0, 5]} />
              <YAxis dataKey="genre" type="category" tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar
                dataKey="count"
                fill="url(#greenGradient)"
                radius={[0, 5, 5, 0]}
              >
                <LabelList dataKey="count" position="right" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </section>
      </section>

      <section className={styles["by-week"]}>
        <h1 className={styles["title"]}>By Year</h1>

        <ResponsiveContainer width="100%" height={200}>
          <BarChart
            data={data.byReleaseYear}
            margin={{ top: 20, right: 0, left: 0, bottom: 0 }}
            barCategoryGap="1%"
          >
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8884d8" />
                <stop offset="100%" stopColor="#84d8d8" />
              </linearGradient>
            </defs>
            <Tooltip />
            <XAxis
              dataKey="year"
              tickFormatter={(year) => (year % 10 === 0 ? year.toString() : "")}
              interval={0}
              tick={{ fontSize: 15 }}
            />{" "}
            <Bar
              dataKey="count"
              fill="url(#barGradient)"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </section>
    </>
  );
}

export default BottomStats;
