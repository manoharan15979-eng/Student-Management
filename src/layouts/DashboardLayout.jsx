
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function DashboardLayout() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="app-shell">

      {/* Sidebar */}
      <Sidebar
        isOpen={isOpen}
        onNavigate={() => setIsOpen(false)}
      />

      {/* Main Content */}
      <div className="main-area">

        {/* Navbar */}
        <Navbar
          onMenuClick={() => setIsOpen(!isOpen)}
          isMenuOpen={isOpen}
        />

        {/* Page Content */}
        <main className="page-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;
