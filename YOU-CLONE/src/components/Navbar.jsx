import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";
import { FaBars, FaSearch, FaMicrophone, FaVideo, FaBell } from "react-icons/fa";
import logo from "../assets/logo.png";
import profile from "../assets/profile.jpg";
import Login from "./Login/Login";

const Navbar = ({ toggleSidebar, handleSearch }) => {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      handleSearch(input);
      navigate("/search"); // navigate to search route
      setInput("");
    }
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <FaBars className="icon" onClick={toggleSidebar} />
        <img src={logo} alt="logo" className="logo" onClick={() => navigate("/")} />
      </div>

      <div className="nav-center">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="search-btn">
            <FaSearch style={{ color: "white" }} />
          </button>
        </form>
        <FaMicrophone className="mic" />
      </div>

      <div className="nav-right">
        <FaVideo className="icon" />
        <FaBell className="icon" />
        <img className="profile" src={profile} alt="profile" />
      </div>
    </div>
  );
};

export default Navbar;
