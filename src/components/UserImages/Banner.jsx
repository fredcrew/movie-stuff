import React from "react";
import DefaultBanner from "../../Media/MovieStuffBanner.png";
import Image from "next/image";

function Banner({ source }) {
  console.log(DefaultBanner);
  return (
    <>
      <Image
        src={source !== "" || source === undefined ? source : DefaultBanner}
        alt="Movie Stuff"
        height={100}
        width={1000}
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
