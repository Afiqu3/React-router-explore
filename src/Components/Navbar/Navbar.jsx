import React, { useState } from "react";
import { Menu, ShoppingCart, X } from "lucide-react";
import Links from "./Links";
import ThemeToggler from "../ThemeToggler/ThemeToggler";

const navigationData = [
  {
    name: "Home",
    path: "/home",
    id: 1,
  },
  {
    name: "About Us",
    path: "/about",
    id: 2,
  },
  {
    name: 'cart',
    path: "/cart",
    id: 3,
  },
  // {
  //   name: "Contract",
  //   path: "/contract",
  //   id: 4,
  // },
  // {
  //   name: "Users",
  //   path: "/users",
  //   id: 5,
  // },
];

const Navbar = () => {
  const links = navigationData.map((nav) => (
    <Links key={nav.id} nav={nav}></Links>
  ));
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav
        className={`flex justify-between items-center pt-7 max-w-7xl lg:mx-auto mx-5 md:py-7 ${
          !isOpen ? "pb-7" : ""
        }`}
      >
        <div className="flex items-center gap-x-3">
          {isOpen ? (
            <X className="md:hidden" onClick={() => setIsOpen(!isOpen)}></X>
          ) : (
            <Menu
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            ></Menu>
          )}
          {/* absolute md:hidden duration-1000 ${isOpen ? "top-18 left-7": "top-18 -left-30"} */}
          {/* md:hidden absolute top-20 left-10 w-full bg-white transition-all duration-1000 ease-in ${isOpen ? "block" : "hidden"} */}
          <h3 className="text-2xl font-bold">Green Earth</h3>
        </div>

        <ul className="md:flex md:items-center hidden gap-x-6">{links}</ul>

        <button className="btn"><ThemeToggler></ThemeToggler></button>
      </nav>
      <ul
        className={`md:hidden mt-2 mb-5 ml-15 space-y-3 max-w-25 duration-1000 ${
          isOpen ? "block" : "hidden"
        }`}
      >
        {links}
      </ul>
    </>
  );
};

export default Navbar;
