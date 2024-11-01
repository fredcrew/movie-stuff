import React from "react";
import {
  BiSolidStar,
  BiListCheck,
  BiBarChartAlt2,
  BiUser,
} from "react-icons/bi";
import styles from "./features.module.css";
import Link from "next/link";

function Features() {
  const features = [
    {
      title: "Rate Movies",
      description:
        "Rate movies based on a 5-star system and now introducing categories.",
      icon: <BiSolidStar />,
    },
    {
      title: "View Your Stats",
      description:
        "View all your stats like favourite genres, decade and average ratings",
      icon: <BiBarChartAlt2 />,
    },
    {
      title: "Manage Watchlists",
      description: "Keep track of films to watch with multiple watchlists.",
      icon: <BiListCheck />,
    },
    {
      title: "Share with friends",
      description:
        "Share all your films and stats with friends, and message them too",
      icon: <BiUser />,
    },
  ];

  return (
    <Link className={styles.featuresContainer} href="/AccountPage">
      {features.map((feature, index) => (
        <div key={index} className={styles.featureBox}>
          <div className={styles.featureIcon}>{feature.icon}</div>
          <h3 className={styles["h3"]}>{feature.title}</h3>
          <p className={styles["p"]}>{feature.description}</p>
        </div>
      ))}
    </Link>
  );
}

export default Features;
