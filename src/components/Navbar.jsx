import React from "react";
import { NavLink, replace, useNavigate } from "react-router-dom";
import logo from "../assets/router.png";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="navbar">
        <img src={logo} alt="logo" width="130px" />
        <ul>
          <NavLink to="/">
            <li>Home</li>
          </NavLink>
          <NavLink to="/product">
            <li>Products</li>
          </NavLink>
          <NavLink to="/about">
            <li>About</li>
          </NavLink>
          <NavLink to="/contact">
            <li>Contact</li>
          </NavLink>
          <NavLink to="/jobs">
            <li>Jobs</li>
          </NavLink>
        </ul>
        <button onClick={() => (navigate("/"), { replace: true })}>
          Get Started
        </button>
      </div>
    </>
  );
};

export default Navbar;
