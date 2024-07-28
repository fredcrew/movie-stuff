import React from "react";
import Image from "next/image";
import "./ProfilePicture.css";

function ProfilePicture({ user, fontSize = 40 }) {
  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="background-div">
        {user !== "" ? (
          <Image
            src={user.Banner}
            height={100}
            width={100}
            alt="Movie Stuff"
            style={{ objectFit: "cover", borderRadius: "50%" }}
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
