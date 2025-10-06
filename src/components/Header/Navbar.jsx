import React from "react";
import { Link, NavLink } from "react-router-dom";
import bookwormImage from "../../assets/bookworm.jpg";

function Navbar() {

  const linkClass = ({ isActive }) =>
    isActive
      ? "m-2 text-pink-500 font-semibold border-b-2 border-pink-600" 
      : "m-2 text-gray-700 hover:text-pink-400"; 

  const links = <>
    <NavLink to="/" className={linkClass}><li className="m-2">Home</li></NavLink>
  <NavLink to="/about" className={linkClass}><li className="m-2">About</li></NavLink>
  <NavLink to="/readlist" className={linkClass}><li className="m-2">Read List</li></NavLink>
  </> 
  return (
    <div className="navbar bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <div className="flex flex-row lg:flex lg:items-center gap-0">
          <a className="text-xl font-bold text-pink-400 ">Boi Poka</a>
        <img src={bookwormImage} alt="" className="w-10 h-9 sm:inline hidden" />
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {links}
        </ul>
      </div>
      <div className="navbar-end gap-2">
        <a className="btn bg-pink-500 text-white hover:bg-white hover:text-black hover:border-pink-600">Sign Up</a>
        <a className="btn bg-pink-500 text-white hover:bg-white hover:text-black hover:border-pink-600">Sign In</a>
      </div>
    </div>
  );
}

export default Navbar;

