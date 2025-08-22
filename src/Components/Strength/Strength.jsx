import React, { useEffect, useState } from "react";
import { schoolStrength } from "../../services/strengthService"; // make sure this is the correct name

function Strength() {
  const [active, setActive] = useState(0);
  const [inactive, setInactive] = useState(0);
  const [activeSchools, setActiveSchools] = useState([]);
  const [inactiveSchools, setInactiveSchools] = useState([]);
  const [showList, setShowList] = useState("");

  useEffect(() => {
    const fetchStrength = async () => {
      try {
        const data = await schoolStrength();
        console.log("Fetched strength data:", data);
        setActive(data?.count?.active || 0);
        setInactive(data?.count?.inactive || 0);
        // Set school lists
        setActiveSchools(data?.activeSchools || []);
        setInactiveSchools(data?.inactiveSchools || []);
      } catch (error) {
        console.error("Failed to fetch school strength:", error);
      }
    };

    fetchStrength();
  }, []);

  const renderSchoolList = (schools) => {
    console.log("Rendering schools:", schools);
    return (
      <div className="mt-4 border p-4 rounded-md "
       style={{ backgroundColor: "var(--form-bg)" }}>
        <h2 className="text-lg font-semibold mb-2"
        style={{ color: "var(--profile-text)" }}>School List</h2>
        {schools.length === 0 ? (
          <p className="text-gray-500 italic">No schools found.</p>
        ) : (
          <ul className="space-y-2">
            {schools.map((school, index) => (
              <li
                key={index}
                className="flex justify-between border-b pb-2"
                style={{ color: "var(--sidebar-text-color)" }}
              >
                <span>{school.school_name}</span>
                <span>{school.school_mobile}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 p-4 md:p-7 min-h-screen flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-6 text-center sm:text-left w-full max-w-6xl">
        All School Strength
      </h1>

      <div className="w-full max-w-7xl space-y-6">
        {/* Status Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            className="strength-active border p-4 rounded-sm shadow-sm text-center cursor-pointer"
            onClick={() => setShowList(showList === "active" ? "" : "active")}
          >
            <p className="text-lg font-semibold">Active Status</p>
            <p className="text-3xl font-bold mt-2">{active}</p>
          </button>
          <button
            className="strength-inactive border p-4 rounded-sm shadow-sm text-center cursor-pointer"
            onClick={() =>
              setShowList(showList === "inactive" ? "" : "inactive")
            }
          >
            <p className="text-lg font-semibold">Inactive Status</p>
            <p className="text-3xl font-bold mt-2">{inactive}</p>
          </button>
        </div>

        {/* Total School */}
        <div
          className="p-4 rounded-sm shadow-md text-center text-lg font-medium border"
          style={{ backgroundColor: "var(--form-bg)" }}
        >
          Total Schools:{" "}
          <span className="font-bold" style={{ color: "var(--profile-text)" }}>
            {active + inactive}
          </span>
        </div>

        {/* Conditional List */}
        {showList === "active" && renderSchoolList(activeSchools || [])}
        {showList === "inactive" && renderSchoolList(inactiveSchools || [])}
      </div>
    </div>
  );
}

export default Strength;
