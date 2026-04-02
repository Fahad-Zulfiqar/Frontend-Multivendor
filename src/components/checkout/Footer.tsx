import { ROUTES } from "@/constants/routes";
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 pb-4 text-[11px] text-[#666]">
      <Link to="#" className="hover:underline">
        Refund policy
      </Link>
      <Link to="#" className="hover:underline">
        Shipping
      </Link>
      <Link to="#" className="hover:underline">
        Privacy policy
      </Link>
      <Link to="#" className="hover:underline">
        Terms of service
      </Link>
      <Link to={ROUTES.CONTACT} className="hover:underline">
        Contact
      </Link>
    </div>
  );
};

export default Footer;
