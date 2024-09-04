import React from "react";
import ProfilePicture from "../UserImages/ProfilePicture";
import styles from "./AccountPageMain.module.css";

function TopBar({ personData }) {
  const year =
    personData?.joined && typeof personData.joined === "string"
      ? personData.joined.slice(5, 7) + "/" + personData.joined.slice(0, 4)
      : "N/A";

  return (
    <nav className={styles["nav-bar"]}>
      <div className={styles["prof-name"]}>
        <div className={styles["profile-picture"]}>
          <ProfilePicture user={personData} fontSize={35} HEIGHT={60} />
        </div>
        <h1>{personData?.friendUserName}</h1>
      </div>

      <div className={styles["nav-bar-stats"]}>
        <div className={styles["nav-bar-stat"]}>
          <h1>{personData.NoReviews || ""}</h1>
          <div>Ratings</div>
        </div>

        <div className={styles["nav-bar-stat"]}>
          <h1>{year}</h1>
          <div>Joined</div>
        </div>
      </div>
    </nav>
  );
}

export default TopBar;
