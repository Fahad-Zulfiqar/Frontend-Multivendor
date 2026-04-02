import { motion } from "framer-motion";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const AnimatedNavLink = ({ to, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <NavLink to={to}>{children}</NavLink>
      <motion.div
        className="absolute bottom-0 left-0 h-[0.5px] bg-white rounder-xl"
        initial={{ width: 0 }}
        animate={{ width: isHovered ? "100%" : 0 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
};

export default AnimatedNavLink