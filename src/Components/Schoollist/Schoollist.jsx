import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import Swal from "sweetalert2";
import {
  FaUserCircle,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import {
  getSchool,
  deleteSchool,
} from "../../features/schoolSlice";

function Schoollist() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    data: schools,
    loading,
    error,
  } = useSelector((state) => state.school);

  // 📥 Fetch schools on mount
  useEffect(() => {
    dispatch(getSchool());
  }, [dispatch]);

  const handleEdit = (school) => {
    navigate("/updateschool", { state: { schoolToEdit: school } });
  };
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deleteSchool(id))
          .unwrap()
          .then(() => {
            Swal.fire({
              title: "Deleted!",
              text: "School deleted successfully.",
              icon: "success",
              confirmButtonText: "OK",
            });
          })
          .catch((error) => {
            Swal.fire({
              title: "Error!",
              text: `Failed to delete: ${error}`,
              icon: "error",
            });
          });
      }
    });
  };

  return (
    <div className="flex-1 min-h-screen p-7 sm:p-7 gap-7 flex justify-center items-start">
      <div
        className="w-full max-w-7xl rounded-sm shadow-2xl p-6 space-y-8 overflow-y-auto "
        style={{
          backgroundColor: "var(--form-bg)",
          fontSize: "var(--font-size)",
          maxHeight: "calc(100vh - 55px)",
        }}
      >
        <div className="overflow-x-auto rounded-md shadow-md">
          <table className="min-w-full border border-collapse">
            <thead
              style={{
                color: "var(--text-color)",
                backgroundColor: "var(--thead-Sl)",
              }}
            >
              <tr>
                <th className="p-3 border text-left">School_ID</th>
                <th className="p-3 border text-left">School_Code</th>
                <th className="p-3 border text-left">Logo</th>
                <th className="p-3 border text-left">Name</th>
                <th className="p-3 border text-left">
                  <FaCalendarAlt className="inline mr-1" />
                  Created
                </th>
                <th className="p-3 border text-left">
                  <FaMapMarkerAlt className="inline mr-1" />
                  Address
                </th>
                <th className="p-3 border text-left">
                  <FaPhoneAlt className="inline mr-1" />
                  Mobile
                </th>
                <th className="p-3 border text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {schools && schools.length > 0 ? (
                schools.map((school) => (
                  <tr
                    key={school.school_Id}
                    className="table-sl transition-all"
                  >
                    <td
                      className="p-3 border"
                      style={{ color: "var(--text-color)" }}
                    >
                      ID: {school.school_Id}
                    </td>
                    <td
                      className="p-3 border font-semibold"
                      style={{ color: "var(--profile-text)" }}
                    >
                      {school.school_code}
                    </td>
                    <td className="p-3 border text-center">
                      {school.school_logo ? (
                        <img
                          src={school.school_logo}
                          alt={school.school_name}
                          className="w-10 h-10 rounded-full object-cover inline"
                        />
                      ) : (
                        <FaUserCircle
                          className="text-3xl inline"
                          style={{ color: "var(--sidebar-text-color)" }}
                        />
                      )}
                    </td>
                    <td
                      className="p-3 border font-semibold"
                      style={{ color: "var(--profile-text)" }}
                    >
                      {school.school_name}
                    </td>
                    <td
                      className="p-3 border text-sm"
                      style={{ color: "var(--sidebar-text-color)" }}
                    >
                      {new Date(school.created_date).toISOString().slice(0, 10)}
                    </td>
                    <td
                      className="p-3 border text-sm"
                      style={{ color: "var(--sidebar-text-color)" }}
                    >
                      {school.school_add}
                    </td>
                    <td
                      className="p-3 border text-sm"
                      style={{ color: "var(--sidebar-text-color)" }}
                    >
                      {school.school_mobile}
                    </td>
                    <td className="p-3 border text-sm text-center">
                      {/* Edit Button */}
                      <button
                        onClick={() => handleEdit(school)}
                        className="px-3 py-1 rounded-full text-xl cursor-pointer"
                        title="Edit"
                        style={{
                          color: "var(--profile-text)",
                        }}
                      >
                        <FaEdit />
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(school.id)}
                        className="px-3 py-1 rounded-full text-xl cursor-pointer"
                        title="Delete"
                        style={{
                          color: "red",
                        }}
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center text-gray-500 p-4">
                    {loading
                      ? "Loading schools..."
                      : error || "No schools available."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Schoollist;
