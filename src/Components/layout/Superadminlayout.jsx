import React from "react";
import { Outlet } from "react-router";
import Header from "../Header/Header";
import SASidedashboard from "../SASidedashboard/SASidedashboard"

function StudentLayout() {
  return (
    <>
      <Header />
      <div className="flex flex-col md:flex-row min-h-screen"
      style={{backgroundColor: "var(--bgcolor)"}}>
        {/* left side */}
        <SASidedashboard />
        <Outlet />
      </div>
    </>
  );
}

export default StudentLayout;
