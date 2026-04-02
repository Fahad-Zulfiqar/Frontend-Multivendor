import React, { type PropsWithChildren } from "react";
import Header from "../checkout/Header";

const ServicesLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className=" min-h-screen bg-white mx-auto">
      <Header />

      {/* Main content */}
      <div className="  text-black">
        <div>{children}</div>
      </div>
    </div>
  );
};

export default ServicesLayout;
