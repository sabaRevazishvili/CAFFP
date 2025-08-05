import React, { useEffect, useState } from "react";
import logo from "../assets/images/caffp_logo.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { routes } from "../constants/routes";
import { icons } from "../constants/contactIcons";
import NavList from "../components/NavList";

const Navbar = () => {
  const [activePath, setActivePath] = useState(() => {
    return sessionStorage.getItem("activePath") || "/";
  });
  useEffect(() => {
    sessionStorage.setItem("activePath", activePath);
  }, [activePath]);
  return (
    <nav className="h-18 fixed flex items-center justify-between flex-row px-40 bg-white w-full z-20 ">
      <ul className="flex items-center space-x-6 flex-row">
        <img className="h-17" src={logo} />
        {routes.map((route, index) => (
          <li key={index}>
            <NavList
              text={route.title}
              path={route.path}
              activePath={activePath}
              setActivePath={setActivePath}
            />
          </li>
        ))}
      </ul>
      <ul className="flex items-center space-x-6 flex-row">
        {icons.map((icon, index) => (
          <li key={index}>
            <a href={icon.path} className="text-2xl" target="_blank">
              <FontAwesomeIcon icon={icon.icon} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
