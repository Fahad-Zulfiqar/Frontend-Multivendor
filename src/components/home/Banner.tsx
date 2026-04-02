import React from "react";

interface Props {
  image: string;
}

const Banner = ({ image }: Props) => {
  return (
    <div>
      <img src={image} alt="banner image" />
    </div>
  );
};

export default Banner;
