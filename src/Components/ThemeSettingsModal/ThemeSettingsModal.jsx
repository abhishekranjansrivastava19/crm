import React, { useState } from "react";

const ThemeSettingsModal = ({ onClose }) => {
  const colors = [
    "#FFFFFF", "#4D44B5", "#056468", "#4D06A5", "#DC3545", "#FD7E14",
    "#5155C3", "#20C997", "#17A2B8", "#94618E", "#00273A", "#432D29",
    "#4885ED", "#4CB32B"
  ];

  const fonts = ["Roboto", "Poppins", "Open Sans", "HelveticaNeue"];
  const sidebarPositions = ["fixed", "static"];

  const [selectedColors, setSelectedColors] = useState({
    primary: "",
    nav: "",
    header: "",
    sidebar: ""
  });
  const [selectedFont, setSelectedFont] = useState("");
  const [selectedSidebarPos, setSelectedSidebarPos] = useState("");

  const handleColorSelect = (key, color) => {
    setSelectedColors(prev => ({ ...prev, [key]: color }));
  };

  const handleSave = () => {
    console.log("Saved Theme Settings:", {
      ...selectedColors,
      font: selectedFont,
      sidebarPosition: selectedSidebarPos
    });
    alert("Theme settings saved!");
    onClose(); // Close modal after save
  };

  const handleDelete = () => {
    setSelectedColors({ primary: "", nav: "", header: "", sidebar: "" });
    setSelectedFont("");
    setSelectedSidebarPos("");
  };

  return (
    <div className="fixed inset-0 bg-opacity-50 flex justify-end mt-30 mr-5">
      <div
        className=" p-6 rounded-l-lg shadow-lg w-[620px]  h-[550px] "
        style={{ backgroundColor: "var(--sidebar-bg, white)" }}
      >
        <button
          className="absolute top-2 right-2 text-gray-600 hover:text-black text-xl"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold mb-6">Theme Settings</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Color Pickers */}
          {["primary", "nav", "header", "sidebar"].map(key => (
            <div key={key}>
              <h3 className="font-semibold capitalize mb-2">{key} Color</h3>
              <div className="flex flex-wrap gap-2">
                {colors.map((color, i) => (
                  <div
                    key={`${key}-${i}`}
                    className={`w-8 h-8 rounded cursor-pointer border-2 ${
                      selectedColors[key] === color
                        ? "border-black"
                        : "border-gray-300"
                    }`}
                    style={{ backgroundColor: color }}
                    title={color}
                    onClick={() => handleColorSelect(key, color)}
                  />
                ))}
              </div>
            </div>
          ))}

          {/* Font Picker */}
          <div>
            <h3 className="font-semibold mb-2">Body Font</h3>
            <ul className="space-y-1">
              {fonts.map((font, i) => (
                <li
                  key={i}
                  className={`cursor-pointer hover:underline ${
                    selectedFont === font ? "font-bold text-blue-600" : ""
                  }`}
                  style={{ fontFamily: font }}
                  onClick={() => setSelectedFont(font)}
                >
                  {font}
                </li>
              ))}
            </ul>
          </div>

          {/* Sidebar Position Picker */}
          <div>
            <h3 className="font-semibold mb-2">Sidebar Position</h3>
            <ul className="space-y-1">
              {sidebarPositions.map((pos, i) => (
                <li
                  key={i}
                  className={`cursor-pointer hover:underline ${
                    selectedSidebarPos === pos ? "font-bold text-blue-600" : ""
                  }`}
                  onClick={() => setSelectedSidebarPos(pos)}
                >
                  {pos}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex justify-end gap-4">
          <button
            onClick={handleDelete}
            className=" hover-button px-4 py-2 rounded "
          >
            Delete
          </button>
          <button
            onClick={handleSave}
            className="hover-button px-4 py-2 rounded "
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThemeSettingsModal;
