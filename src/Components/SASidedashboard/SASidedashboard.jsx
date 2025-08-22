import React from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import {
  FaSchool,
  FaListAlt,
  FaUsers,
  FaExchangeAlt,
  FaSignOutAlt,
} from "react-icons/fa";

import { logoutUser } from "../../features/loginSlice";

function SASidedashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logoutUser()); // clear redux + localStorage
    navigate("/"); // redirect to login
  };

  const navItems = [
    { name: "Add School", slug: "/addschool", icon: <FaSchool /> },
    { name: "School List", slug: "/schoollist", icon: <FaListAlt /> },
    { name: "Strength", slug: "/strength", icon: <FaUsers /> },
    { name: "Import", slug: "/import", icon: <FaExchangeAlt /> },
    // { name: "Export", slug: "/export", icon: <FaExchangeAlt /> },
    { name: "Logout", slug: "/", icon: <FaSignOutAlt />, isLogout: true },
  ];

  return (
    <>
      {/* Sidebar */}
      <div
        className="w-full md:w-64 p-7"
        style={{ backgroundColor: "var(--sidebar-bg)" }}
      >
        <Link to={"/sadashboard"}>
          <h2
            className="sidebar-links-custom text-xl font-semibold mb-4"
            // style={{ color: "var(--sidebar-text-color)" }}
          >
            Dashboard
          </h2>
        </Link>
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() =>
                  item.isLogout ? handleLogout() : navigate(item.slug)
                }
                className="sidebar-links-custom w-full flex items-center gap-3 text-left px-3 py-2 rounded  transition duration-200"
                style={{ fontSize: "1rem" }}
              >
                <span style={{ fontSize: "0.875rem" }} className="sidebar-item">
                  {item.icon}
                </span>
                <span style={{ fontSize: "0.875rem" }} className="sidebar-item">
                  {item.name}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default SASidedashboard;
