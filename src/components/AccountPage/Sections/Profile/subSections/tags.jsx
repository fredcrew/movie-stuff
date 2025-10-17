import React, { useState, useRef, useEffect } from "react";
import styles from "../Profile.module.css";
import tagStyles from "./tagStyles.module.css";
import ModalInput from "./modalInput";
const imageURL = "https://image.tmdb.org/t/p/w300";
import { disableScroll, enableScroll } from "@/Functions/Scroll";

function Tags() {
  const [editMode, setEditMode] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tagData, setTagData] = useState([]);
  const tagSectionRef = useRef(null);
  const [combineValue, setCombineValue] = useState("");

  const combineSelectedTags = () => {
    setIsModalOpen(true);
    disableScroll();
  };

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetch("/api/getTags");
        const data = await response.json();
        setTagData(data);
      } catch (error) {
        console.log(error);
      }
    };
    getData();
  }, []);

  const handleConfirmCombine = async () => {
    try {
      const response = await fetch("/api/combineTags", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          selectedTags,
          combinedValue: String(combineValue).trim().toLowerCase(),
        }),
      });

      const data = await response.json();

      if (response.status === 400) {
        window.alert(
          "Combined Tag is already in use. Please choose a different value."
        );
        setSelectedTags([]);
      } else if (response.status === 200) {
        setTagData(data);
        setSelectedTags([]);
      } else {
        setSelectedTags([]);
        window.alert("Something went wrong, please try again.");
      }
    } catch (error) {
      console.error("handleConfirmCombine error:", error);
      window.alert("Something went wrong.");
    }

    setIsModalOpen(false);
  };

  const handleCancel = () => (setIsModalOpen(false), enableScroll());

  const toggleEditMode = () => {
    setEditMode(!editMode);
    setSelectedTags([]);
  };

  const deleteSelectedTags = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the selected tag(s): ${selectedTags.join(
        ", "
      )}?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch("/api/deleteTags", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          selectedTags: selectedTags.map((t) => String(t).trim().toLowerCase()),
        }),
      });

      const data = await response.json();

      if (response.status === 200) {
        setTagData(data);
        setSelectedTags([]);
      } else {
        window.alert(data.error || "Failed to delete tags");
      }
    } catch (error) {
      console.error("deleteSelectedTags error:", error);
      window.alert("Something went wrong");
    }
  };

  const handleTagClick = (tag) => {
    if (editMode) {
      setSelectedTags((prev) =>
        prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
      );
    } else {
      if (selectedTags.includes(tag)) {
        setSelectedTags((prev) => prev.filter((t) => t !== tag));
      } else {
        setSelectedTags([...selectedTags, tag]);

        setTimeout(() => {
          tagSectionRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 10);
      }
    }
  };

  const handleDoneClick = () => {
    setSelectedTags([]);
  };

  return (
    <>
      <div
        className={styles["film-section"]}
        style={{ marginTop: 50 }}
        ref={tagSectionRef}
      >
        <div className={tagStyles["top-bar"]}>
          <h1 className={styles["title"]} style={{ marginBottom: 0 }}>
            Tags
          </h1>
          {!editMode ? (
            selectedTags.length > 0 ? (
              <button
                className={tagStyles["edit-button"]}
                onClick={handleDoneClick}
              >
                Done
              </button>
            ) : (
              <button
                className={tagStyles["edit-button"]}
                onClick={toggleEditMode}
              >
                Edit
              </button>
            )
          ) : (
            <div className={tagStyles["edit-toolbar"]}>
              <button
                onClick={deleteSelectedTags}
                disabled={selectedTags.length === 0}
                className={
                  selectedTags.length === 0 ? tagStyles["disabled"] : ""
                }
              >
                Delete
              </button>
              <button
                onClick={combineSelectedTags}
                disabled={selectedTags.length < 2}
                className={selectedTags.length < 2 ? tagStyles["disabled"] : ""}
              >
                Combine
              </button>
              <button onClick={toggleEditMode}>Done</button>
            </div>
          )}
        </div>

        <ModalInput
          isOpen={isModalOpen}
          onClose={handleCancel}
          onConfirm={handleConfirmCombine}
          setCombineValue={setCombineValue}
          combineValue={combineValue}
        />

        <div className={tagStyles["tag-list"]}>
          {tagData?.userTags?.map((tag, index) => (
            <span
              key={index}
              className={`${tagStyles["tag-pill"]} ${
                selectedTags.includes(tag) ? tagStyles["selected"] : ""
              }`}
              onClick={() => handleTagClick(tag)}
            >
              {tag}
            </span>
          ))}
        </div>

        {selectedTags.length > 0 && !editMode && (
          <section className={tagStyles["posters-section"]}>
            {tagData?.ratedData
              ?.filter((movie) =>
                selectedTags.every((tag) => movie.tags.includes(tag))
              )
              .map((movie, index) => (
                <img
                  key={index}
                  src={imageURL + movie.posterPath}
                  alt="Movie Poster"
                  className={tagStyles["poster"]}
                />
              ))}
          </section>
        )}
      </div>
    </>
  );
}

export default Tags;
