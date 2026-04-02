import React from "react";

const Loader = () => {
  return (
    <span
      style={{
        width: "100px",
        height: "100px",
        margin: "auto",
        display: "block", //center the spinner
      }}
    >
      <span className="animate-ping inline-flex h-full w-full rounded-full bg-black"></span>
    </span>
  );
};

export default Loader;
