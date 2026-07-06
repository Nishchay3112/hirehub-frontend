import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from ".././components/layout/Navbar";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar stays constant across pages */}
      <Navbar />

      {/* Page content renders here */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
