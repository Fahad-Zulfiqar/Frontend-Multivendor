import { ROUTES } from "@/constants/routes";
import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className=" flex w-full justify-center items-center py-3 border-b-gray-200 border border-l-0 border-r-0 border-t-0 bg-white h-21.75">
      <Link to={ROUTES.HOME}>
        <img
          src={
            "https://cdn.shopify.com/s/files/1/0722/8106/3702/files/logo_x320.png?v=1676901766"
          }
          alt="Zero"
          className="h-11 w-auto object-contain"
        />
      </Link>
    </div>
  );
};

export default Header;
