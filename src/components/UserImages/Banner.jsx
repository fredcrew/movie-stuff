import React from "react";
import DefaultBanner from "../../Media/MovieStuffBanner.png";

function Banner({ source }) {
  return (
    <>
      <img
        src={source !== "" ? source : DefaultBanner}
        alt="Movie Stuff"
        style={{
          width: "100%",
          objectFit: "cover",
          height: "100%",
          borderRadius: "10px 10px 0 0",
        }}
      />
    </>
  );
}

export default Banner;
