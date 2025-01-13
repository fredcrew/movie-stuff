import ProfilePicture from "@/components/UserImages/ProfilePicture";
import React from "react";
import styles from "./topBar.module.css";

function TopBar({ data }) {
  if (!data) return;

  return (
    <section className={styles["top-bar"]}>
      <ProfilePicture user={data.user} HEIGHT={60} fontSize={35} />
      <div className={styles["datas-parent"]}>
        <div className={styles["data"]}>
          <h1>{data.total && data.total}</h1>
          <h2>TOTAL RATINGS</h2>
        </div>

        <div className={styles["data"]}>
          <h1>{data.averageWeek && data.averageWeek.toFixed(1)}</h1>
          <h2>AVERAGE PER WEEK</h2>
        </div>

        <div className={styles["data"]}>
          <h1>{data.byYear && data.byYear[0].count}</h1>
          <h2>THIS YEAR</h2>
        </div>
      </div>
    </section>
  );
}

export default TopBar;
