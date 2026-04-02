import React, { PropsWithChildren } from "react";

const Heading = ({ children }: PropsWithChildren) => {
  return (
    <h2 className="text-[21px] md:text-[22.5px] font-zeroBold pb-3">
      {children}
    </h2>
  );
};

export default Heading;
