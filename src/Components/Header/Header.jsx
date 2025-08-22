import React, { useState } from "react";
import { FaMoon, FaBell } from "react-icons/fa";
import { MdFullscreen } from "react-icons/md";
import { FiSettings } from "react-icons/fi";
import { MdApps } from "react-icons/md";
import companyLogo from "../../assets/image/company_logo.png";
import ThemeSettingsModal from "../ThemeSettingsModal/ThemeSettingsModal";

function Header() {
  const el = document.documentElement;
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (el.requestFullscreen) {
        el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        /* Safari */
        el.webkitRequestFullscreen();
      } else if (el.msRequestFullscreen) {
        /* IE11 */
        el.msRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        /* Safari */
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        /* IE11 */
        document.msExitFullscreen();
      }
    }
  };

  React.useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  return (
    <div>
      <header
        className="grid grid-cols-3 md:grid-cols-12 items-center p-1 shadow-md sticky z-50 top-0"
        style={{ backgroundColor: "var(--header)" }}
      >
        {/* Logo and Title Section (col-span-2 on md and up) */}
        <div className="col-span-2 flex items-center ml-4 space-x-2 ">
          <img src={companyLogo} alt="logo" className="w-48 h-14 rounded-sm" />
        </div>

        {/* Main Content Section (col-span-10 on md and up) */}
        <div className="col-span-10 grid grid-cols-1 md:grid-cols-2 items-center gap-4 mt-4 md:mt-0">
          {/* Page Title with Icon */}
          <div className="flex items-center space-x-2 ">
            <span
              className=""
              style={{
                color: "var(--sidebar-bg)",
              }}
            >
              <MdApps size={24} />
            </span>
            <h1
              className="text-2xl md:text-2xl font-semibold"
              style={{
                color: "var(--sidebar-bg)",
              }}
            >
              Super Admin
            </h1>
          </div>

          {/* Action Buttons */}
          <div className="mr-6 flex justify-end items-center space-x-4">
            <button
              className="transition border-1 p-3  rounded-lg border-none cursor-pointer "
              style={{
                backgroundColor: "var(--header-icon-border)",
                color: "var(--sidebar-bg)",
              }}
            >
              <FaMoon size={20} />
            </button>
            <button
              onClick={toggleFullscreen}
              className="transition border-1 p-3  rounded-lg border-none  cursor-pointer"
              style={{
                backgroundColor: "var(--header-icon-border)",
                color: "var(--sidebar-bg)",
              }}
            >
              <MdFullscreen size={20} />
            </button>
            <button
              className="transition border-1 p-3  rounded-lg border-none  cursor-pointer"
              style={{
                backgroundColor: "var(--header-icon-border)",
                color: "var(--sidebar-bg)",
              }}
            >
              <FaBell size={20} />
            </button>
            <button
              onClick={() => setShowModal(true)}
              className="transition border-1 p-3  rounded-lg border-none cursor-pointer"
              style={{
                backgroundColor: "var(--header-icon-border)",
                color: "var(--sidebar-bg)",
              }}
            >
              <FiSettings size={20} />
            </button>
          </div>
        </div>
      </header>
      {showModal && <ThemeSettingsModal onClose={() => setShowModal(false)} />}
    </div>
  );
}

export default Header;
