




import React from "react";
import { FaFileExcel, FaFileCsv, FaDownload } from "react-icons/fa";

function Export() {
  const handleExport = (type) => {
    alert(`Exporting as ${type}...`);
    // Add logic to generate and download the file here
  };

  return (
    <div className="flex-1 p-4 sm:p-6 min-h-screen flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-6 sm:text-left w-full">
        Export School Data
      </h1>

      <div
        className="p-6 rounded-xl shadow-lg w-full max-w-7xl mx-auto"
        style={{ backgroundColor: "var(--form-bg)" }}
      >
        <h2
          className="text-xl font-bold mb-4 text-center"
          style={{ color: "var(--profile-text)" }}
        >
          Export Options
        </h2>

        {/* Export Options Styled Like Import */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Excel Box */}
          <div
            className="flex flex-col items-center justify-center border-2 border-dashed p-6 rounded-lg cursor-pointer transition hover:shadow-md"
            onClick={() => handleExport("Excel")}
          >
            <FaFileExcel
              className="text-5xl mb-2"
              style={{ color: "var(--payment-complete)" }}
            />
            <p
              className="text-center text-lg font-medium"
              style={{ color: "var(--sidebar-text-color)" }}
            >
              Export as Excel
            </p>
          </div>

          {/* CSV Box */}
          <div
            className="flex flex-col items-center justify-center border-2 border-dashed p-6 rounded-lg cursor-pointer transition hover:shadow-md"
            onClick={() => handleExport("CSV")}
          >
            <FaFileCsv
              className="text-5xl mb-2"
              style={{ color: "var(--primary-color)" }}
            />
            <p
              className="text-center text-lg font-medium"
              style={{ color: "var(--sidebar-text-color)" }}
            >
              Export as CSV
            </p>
          </div>
        </div>

        {/* Export All Button */}
        <div className="mt-6 text-center">
          <button
            onClick={() => handleExport("All")}
            className="hover-button inline-flex items-center gap-2 px-5 py-3 rounded-lg text-md font-medium transition"
          >
            <FaDownload />
            Export All Data
          </button>
        </div>
      </div>
    </div>
  );
}

export default Export;
