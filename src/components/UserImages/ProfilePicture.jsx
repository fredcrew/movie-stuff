import React from "react";
import "./ProfilePicture.css";

function ProfilePicture({
  user,
  fontSize = 40,
  HEIGHT = 35,
  notifications = 0,
}) {
  if (!user) {
    return <div></div>;
  }

  return (
    <>
      <div className="background-div" style={{ width: HEIGHT, height: HEIGHT }}>
        {user.ProfilePicture !== "" ? (
          <img
            src={user.ProfilePicture}
            alt="Movie Stuff"
            className="prof-pic"
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 50,
            }}
          />
        ) : (
          <span className="initials" style={{ fontSize: `${fontSize}px` }}>
            {user.firstName ? user.firstName.slice(0, 1) : ""}
            {user.lastName ? user.lastName.slice(0, 1) : ""}
          </span>
        )}
        {notifications > 0 && (
          <div className="notification-circle">
            <h1 className="notification-count">{notifications}</h1>
          </div>
        )}
      </div>
    </>
  );
}

export default ProfilePicture;
