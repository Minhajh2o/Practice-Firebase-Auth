import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
    const links = [
        <NavLink to="/" key="home">Home</NavLink>,
        <NavLink to="/login" key="login">Login</NavLink>,
        <NavLink to="/signup" key="signup">Signup</NavLink>
    ];

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 gap-4">
          {links}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
