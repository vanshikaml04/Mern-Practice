import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../store/Auth";

const Navbar = () => {
  const { isloggedIn } = useAuth();
  return (
    <div>
      <header>
        <div className="container">
          <div className="logo-brand">
            <NavLink to="/">Admin Portal</NavLink>
          </div>
          <nav>
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/ErrorPage">Error Page</NavLink>
            </li>
            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
            <li>
              <NavLink to="/service">Service</NavLink>
            </li>
            {isloggedIn ? (
              <li>
                <NavLink to="/logout">Logout</NavLink>
              </li>
            ) : (
              <>
                <li>
                  <NavLink to="/register">Register</NavLink>
                </li>
                <li>
                  <NavLink to="/login">Login</NavLink>
                </li>
              </>
            )}
          </nav>
        </div>
      </header>
    </div>
  );
};

export default Navbar;
