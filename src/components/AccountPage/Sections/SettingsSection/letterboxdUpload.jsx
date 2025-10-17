import React, { useState } from "react";
import Papa from "papaparse";
import styles from "./letterboxdUpload.module.css";

function LetterboxdUpload() {
  const [diaryFile, setDiaryFile] = useState(null);
  const [reviewsFile, setReviewsFile] = useState(null);
  const [disableSubmit, setDisableSubmit] = useState([true, true]);

  const validateFile = (file, expectedName) =>
    file && file.name.toLowerCase().includes(expectedName);

  const handleFile = (e, expectedName, index, setFile) => {
    const file = e.target.files?.[0];
    if (validateFile(file, expectedName)) {
      setFile(file);
      setDisableSubmit((prev) => {
        const updated = [...prev];
        updated[index] = false;
        return updated;
      });
    } else {
      alert(`Please select the correct ${expectedName} file`);
      setFile(null);
      setDisableSubmit((prev) => {
        const updated = [...prev];
        updated[index] = true;
        return updated;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (disableSubmit.includes(true)) {
      alert("Please select the correct files before submitting.");
      return;
    }

    try {
      const diaryData = await new Promise((resolve, reject) => {
        Papa.parse(diaryFile, {
          header: true,
          complete: (results) => resolve(results.data),
          error: (err) => reject(err),
        });
      });

      const reviewsData = await new Promise((resolve, reject) => {
        Papa.parse(reviewsFile, {
          header: true,
          complete: (results) => resolve(results.data),
          error: (err) => reject(err),
        });
      });

      const reviewMap = {};
      reviewsData.forEach(({ Name, Review }) => {
        if (Name && Review) {
          reviewMap[Name.trim()] = Review.trim();
        }
      });

      const mergedData = diaryData.map((entry) => {
        const title = entry.Name?.trim();
        return {
          ...entry,
          Review: reviewMap[title] || "",
        };
      });

      const res = await fetch("/api/importLetterboxdDiary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ parsedData: mergedData }),
      });

      const json = await res.json();
      alert("Upload successful!");
    } catch (error) {
      console.error("Upload error:", error);
      alert("Error parsing or uploading files.");
    }
  };

  return (
    <div className={styles["upload-container"]}>
      <h2 className={styles["title"]}>Upload Your Letterboxd Films</h2>

      <p className={styles["instructions"]}>
        1. Go to <strong>Letterboxd Settings → Data → Export Your Data</strong>
      </p>
      <p className={styles["instructions"]}>
        2. Download and extract the zip file.
      </p>
      <p className={styles["instructions"]}>
        3. Upload the following files from the folder:
      </p>

      <div className={styles["file-upload-group"]}>
        <label className={styles["label"]}>
          Diary CSV:
          <input
            type="file"
            accept=".csv"
            onChange={(e) => handleFile(e, "diary.csv", 0, setDiaryFile)}
            className={styles["file-input"]}
          />
        </label>

        <label className={styles["label"]}>
          Reviews CSV:
          <input
            type="file"
            accept=".csv"
            onChange={(e) => handleFile(e, "reviews.csv", 1, setReviewsFile)}
            className={styles["file-input"]}
          />
        </label>
      </div>

      <button onClick={handleSubmit} className={styles["submit-button"]}>
        Upload & Import
      </button>
    </div>
  );
}

export default LetterboxdUpload;
