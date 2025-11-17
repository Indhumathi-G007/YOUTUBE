import React from "react";
import "./Sidebar.css";
import { FaHome, FaFire, FaVideo, FaHistory, FaThumbsUp, FaClock } from "react-icons/fa";

const Sidebar = ({ sidebar, goToHome }) => {
  return (
    <div className={sidebar ? "sidebar" : "sidebar close"}>
      {/* Home button */}
      <div className="sidebar-item" onClick={goToHome}>
        <FaHome /> Home
      </div>

      <div className="sidebar-item"><FaFire /> Trending</div>
      <div className="sidebar-item"><FaVideo /> Subscriptions</div>
      <hr />
      <div className="sidebar-item"><FaHistory /> History</div>
      <div className="sidebar-item"><FaThumbsUp /> Liked Videos</div>
      <div className="sidebar-item"><FaClock /> Watch Later</div>
    </div>
  );
};

export default Sidebar;
