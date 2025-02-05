import React from "react";
import styles from "../Profile.module.css";
const imageURL = "https://image.tmdb.org/t/p/w300";

function Collections({ collections }) {
  return (
    <div className={styles["film-section"]} style={{ marginTop: 50 }}>
      <h1 className={styles["title"]}>Collections</h1>
      <div className={styles["films"]}>
        {collections && collections.length > 0 ? (
          collections.map((collection, index) => (
            <div className={styles["profile-film"]} key={index}>
              <img
                src={imageURL + collection.poster}
                alt="collection film poster"
              />
            </div>
          ))
        ) : (
          <h1
            style={{
              color: "darkslategray",
              fontSize: 15,
              fontWeight: 400,
              width: 300,
              marginTop: -5,
            }}
          >
            No Completed Collections
          </h1>
        )}
      </div>
    </div>
  );
}

export default Collections;
