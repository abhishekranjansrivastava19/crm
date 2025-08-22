import React from "react";
import { useState } from "react";
import { FaFileExcel, FaUpload, FaTrash } from "react-icons/fa";
import { importExcelFile } from "../../services/importService";

function ImportExcel() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.name.match(/\.(xlsx|xls)$/)) {
      setFile(selectedFile);
      setMessage("");
    } else {
      alert("Please upload a valid Excel file (.xlsx or .xls)");
    }
  };

  const handleImport = async () => {
    if (!file) {
      alert("Please select a file first");
      return;
    }

    try {
      setLoading(true);
      const response = await importExcelFile(file);
      // console.log("Server response:", response);
      setMessage("✅ File imported successfully.");
    } catch (error) {
      console.error("Import failed:", error);
      setMessage("❌ Failed to import file. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetFile = () => {
    setFile(null);
    setMessage("");
  };
  return (
    <>
      <div className="flex-1 p-4 md:p-7 min-h-screen flex flex-col items-center space-y-14">
        <h1 className="text-2xl font-bold mb-6 text-center sm:text-left w-full">
          Import Excel Sheet
        </h1>
        <div
          className="p-6 rounded-xl shadow-lg w-full max-w-7xl mx-auto"
          style={{ backgroundColor: "var(--form-bg)" }}
        >
          <h2
            className="text-xl font-bold mb-4 text-center"
            style={{ color: "var(--profile-text)" }}
          >
            Import Excel File
          </h2>

          <label
            htmlFor="excelFile"
            className="flex flex-col items-center justify-center border-2 border-dashed p-6 rounded-lg cursor-pointer transition"
          >
            <input
              type="file"
              id="excelFile"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
              className="hidden"
            />
            <FaFileExcel
              className="text-5xl mb-2"
              style={{ color: "var(--payment-complete)" }}
            />
            <p style={{ color: "var(--sidebar-text-color)" }}>
              {file ? file.name : "Click or drag to upload Excel file"}
            </p>
          </label>

          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4 w-full">
            <button
              onClick={handleImport}
              disabled={!file || loading}
              className="import-excel-btn flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition w-full sm:w-auto cursor-pointer"
            >
              <FaUpload />
              {loading ? "Importing..." : "Import"}
            </button>

            <button
              onClick={resetFile}
              disabled={!file}
              className="reset-excel-btn flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition w-full sm:w-auto cursor-pointer "
            >
              <FaTrash />
              Reset
            </button>
          </div>

          {message && (
            <p
              className="mt-4 text-center font-medium"
              style={{ color: "#555" }}
            >
              {message}
            </p>
          )}
        </div>

        {/* table */}

        {/* <table className="w-full max-w-7xl mx-auto border-collapse rounded-xl overflow-hidden shadow-lg "
  style={{ backgroundColor: "var(--form-bg)" }}>
  <thead >
    <tr className="text-center">
      <th className=" px-6 py-3 border-b text-sm font-semibold text-gray-700 ">
        Success
      </th>
      <th className=" px-6 py-3 border-b text-sm font-semibold text-gray-700">
        Total Record
      </th>
      <th className=" px-6 py-3 border-b text-sm font-semibold text-gray-700">
        Inserted Record
      </th>
      <th className=" px-6 py-3 border-b text-sm font-semibold text-gray-700">
        Failed Record
      </th>
    </tr>
  </thead>
  <tbody>
    <tr className="hover:bg-gray-50 transition text-center">
      <td className="px-6 py-4 border-b text-green-600 font-semibold">true</td>
      <td className="px-6 py-4 border-b">67</td>
      <td className="px-6 py-4 border-b">34</td>
      <td className="px-6 py-4 border-b text-red-600 font-semibold">33</td>
    </tr>
  </tbody>
</table> */}

      </div>
    </>
  );
}

export default ImportExcel;
