import React from "react";
import {
  BiSolidStar,
  BiListCheck,
  BiBarChartAlt2,
  BiSearch,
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
      title: "Manage Watchlists",
      description: "Keep track of films to watch with multiple watchlists.",
      icon: <BiListCheck />,
    },
    {
      title: "View Your Stats",
      description:
        "View all your stats like favourite genres, decade and average ratings",
      icon: <BiBarChartAlt2 />,
    },
    {
      title: "Discover Films and Shows",
      description:
        "Discover all favourites with the discover and film picker tabs",
      icon: <BiSearch />,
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
