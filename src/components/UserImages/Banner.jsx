import React from "react";
import Image from "next/image";
import DefaultBanner from "../../Media/MovieStuffBanner.png";

function Banner({ source }) {
  return (
    <>
      <Image
        src={source !== "" ? source : DefaultBanner}
        alt="Movie Stuff"
        width={100}
        height={100}
        style={{ width: "100%", objectFit: "cover" }}
      />
    </>
  );
}

export default Banner;
