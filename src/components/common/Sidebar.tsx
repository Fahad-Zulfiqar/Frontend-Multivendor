import React, { useState } from "react";
// import { Button } from "../ui/button";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants/routes";

interface SidebarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const Sidebar = ({ searchQuery, onSearchChange }: SidebarProps) => {
  // const { pathname } = useLocation();
  // console.log(pathname);
  const [expandedSections, setExpandedSections] = useState({
    Categories: true,
    Price: true,
    Brands: true,
    Sellers: true,
  });

  type SectionKey = "Categories" | "Price" | "Brands" | "Sellers";

  const toggleSection = (section: SectionKey) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleSearchChange = (e) => {
    onSearchChange(e.target.value);
  };

  return (
    <div className=" border border-gray-200 rounded-[15px] py-5 w-75 mx-auto lg:mx-0 max-h-fit">
      <div className="border  mx-4 flex items-center border-[#F0F0F0] bg-[#FAFBFE] rounded-[11px] py-3 px-2 relative">
        <Search className="text-[#9CA3AF] mr-2" />
        <input
          type="text"
          placeholder="Search..."
          className="border-none bg-transparent w-full focus:border-none focus:outline-none"
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>
      <hr className="my-4 border-gray-200" />
      <div className=" mx-4 ">
        {/* Categories */}
        <div className=" p-0">
          <button
            onClick={() => toggleSection("Categories")}
            className={`${
              expandedSections["Categories"] && "bg-white/10"
            } w-full  text-left mb-3`}
          >
            <span className="text-[#263A43] text-base font-semibold mb-3">
              Categories
            </span>
          </button>
          {expandedSections["Categories"] && (
            <div className="flex flex-col  space-y-3  px-6 ">
              {/* Categories List */}
              <Link
                to={`${ROUTES.CATEGORY}/smart-watches`}
                className="text-[#263A43] text-base"
              >
                Smart Watches
              </Link>
              <Link
                to={`${ROUTES.CATEGORY}/earbuds`}
                className="text-[#263A43] text-base"
              >
                EarBuds
              </Link>
              <Link
                to={`${ROUTES.CATEGORY}/headphones`}
                className="text-[#263A43] text-base"
              >
                Headphones
              </Link>
            </div>
          )}
        </div>
      </div>

      
    </div>
  );
};

export default Sidebar;
