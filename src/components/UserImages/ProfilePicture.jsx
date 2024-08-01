import React from "react";
import Image from "next/image";
import "./ProfilePicture.css";

function ProfilePicture({ user, fontSize = 40 }) {
  if (!user) {
    return <div></div>;
  }

  return (
    <>
      <div className="background-div">
        {user.ProfilePicture !== "" ? (
          <img
            src={user.ProfilePicture}
            alt="Movie Stuff"
            className="prof-pic"
          />
        ) : (
          <span className="initials" style={{ fontSize: `${fontSize}px` }}>
            {user.firstName ? user.firstName.slice(0, 1) : ""}
            {user.lastName ? user.lastName.slice(0, 1) : ""}
          </span>
        )}
      </div>
    </>
  );
}

export default ProfilePicture;
