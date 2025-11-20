import React from "react";
import udemyLogo from "../assets/logo/udemyLogo.svg";
import searchIcon from "../assets/icons/search.png";
import cartIcon from "../assets/icons/shopping-cart.png";
import globeIcon from "../assets/icons/globe.png";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-3 shadow-md bg-white">
    

      <span className="flex items-center gap-6">
        <img src={udemyLogo} alt="Udemy Logo" className="w-24 h-auto" />
        <a href="#" className="text-gray-600 hover:text-black">
          Explore
        </a>
      </span>


      <span className="relative flex-1 mx-6">
        <img
          src={searchIcon}
          alt="Search"
          className="w-4 h-4 absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none"
        />
        <input
          type="text"
          placeholder="Search for anything"
          className="w-full border rounded-full px-12 py-2 focus:outline-none"
        />
      </span>

     
      <span className="flex items-center gap-6">
        <a href="#" className="text-gray-700 hover:text-black">
          Plans & Pricing
        </a>
        <a href="#" className="text-gray-700 hover:text-black">
          Udemy Business
        </a>
        <a href="#" className="text-gray-700 hover:text-black">
          Teach on Udemy
        </a>
        <img src={cartIcon} alt="Cart" className="w-6 h-6 cursor-pointer" />
        <a href="#" className="text-purple-700 hover:text-black">
          Login
        </a>
        <a
          href="#"
          className="bg-purple-600 text-white px-2 py-1 rounded-md hover:bg-purple-700 bold-text"
        >
          Sign Up
        </a>
        <img src={globeIcon} alt="Language" className="w-8 h-8 cursor-pointer border border-purple-800 p-1" />
      </span>
    </nav>
  );
};

export default Navbar;
