import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";

const MotionLink = motion.create(Link);

const NavList = ({ text, path, activePath, setActivePath }) => {
  const [isHovered, setIsHovered] = useState(false);

  const isActive = activePath === path;
  const shouldShowUnderline = isHovered || isActive;

  return (
    <MotionLink
      to={path}
      onClick={() => {
        setActivePath(path);
        console.log(activePath);
        console.log(typeof activePath);
      }}
      className="inline-block relative cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="font-big">{text}</span>
      <motion.div
        className="absolute top-8 left-1/2 h-[2px] bg-black"
        initial={{ width: 0, x: "-50%" }}
        animate={
          shouldShowUnderline
            ? { width: "100%", x: "-50%" }
            : { width: 0, x: "-50%" }
        }
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
    </MotionLink>
  );
};

export default NavList;
