import React from "react";
import styles from "./descriptionsSelect.module.css";
import { filmAttributes } from "@/Functions/FilmAttributes";

export default function DescriptionSelects({ descriptions, onChange }) {
  return (
    <div className={styles["describe-section"]}>
      {descriptions.map((val, idx) => (
        <select
          key={idx}
          value={val}
          onChange={(e) => onChange(idx, filmAttributes[e.target.value])}
        >
          <option value="">Select...</option>
          {Object.keys(filmAttributes).map((key) => (
            <option key={key} value={key}>
              {filmAttributes[key]}
            </option>
          ))}
        </select>
      ))}
    </div>
  );
}
