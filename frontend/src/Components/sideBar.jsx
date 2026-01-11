import React, { useState } from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <label className="toggle-btn" htmlFor="check">
        <input
          type="checkbox"
          id="check"
          checked={isOpen}
          onChange={toggleSidebar}
        />
        <span></span>
        <span></span>
        <span></span>
      </label>
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <ul>
          <li><Link to="/AdminDashboard">Dashboard</Link></li>
          <li><Link to="/purchases">Display All Purchases</Link></li>
          <li><Link to="/modifyProducts">Managing Products</Link></li>
          <li><Link to="/addProducts">Add Products</Link></li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
