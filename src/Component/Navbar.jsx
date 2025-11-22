import React, { useState } from "react";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  // Search Function
  const handleSearch = () => {
    if (searchText.trim().length > 0) {
      navigate(`/search/${searchText}`);
      setSearchText("");
    }
  };

  return (
    <div className="navbar bg-black/90 text-white shadow-sm sticky top-0 z-50">
      
      {/* LEFT */}
      <div className="navbar-start">
        {/* MOBILE MENU BUTTON */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>

          {/* MOBILE MENU LIST */}
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-200 text-black rounded-box mt-3 w-52 p-2 shadow z-20"
          >
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/retro">Retro Collections</NavLink></li>
            <li><NavLink to="/club">Club Jersey</NavLink></li>
            <li><NavLink to="/country">Country Jersey</NavLink></li>
            <li><NavLink to="/coming">Coming Soon</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
          </ul>
        </div>

        <NavLink to="/" className="text-xl font-bold">
          <div className="flex items-center gap-2">
            <img
              className="w-20 h-15 object-contain"
              src="https://i.ibb.co/xdfWKLk/logo.png"
              alt="Logo"
            />
            <h1 className="text-lg sm:text-2xl font-bold">KiT CLUB</h1>
          </div>
        </NavLink>
      </div>

      {/* CENTER */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-3 text-[16px]">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/club">Club Jersey</NavLink></li>
          <li><NavLink to="/country">Country Jersey</NavLink></li>
          <li><NavLink to="/retro">Retro Collections</NavLink></li>
          <li><NavLink to="/coming">Coming Soon</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
        </ul>
      </div>

      {/* RIGHT */}
      <div className="navbar-end gap-4">

        {/* SEARCH */}
        <div className="flex items-center bg-base-200/70 px-2 py-1 rounded-full shadow-inner">
          <FaSearch
            className="text-orange-600 text-[16px] mr-1 cursor-pointer"
            onClick={handleSearch}
          />

          <input
            type="text"
            placeholder="Search Jersey..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="bg-transparent outline-none text-black text-sm w-20 md:w-20 lg:w-40"
          />
        </div>

        <NavLink>
          <FaShoppingCart className="text-2xl text-orange-600" />
        </NavLink>

      </div>
    </div>
  );
}

export default Navbar;
