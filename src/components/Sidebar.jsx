

import {
  LayoutDashboard,
  Users,
  Info,
  GraduationCap
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar({ isOpen, onNavigate }) {
  return (
    <aside
      className={`sidebar${isOpen ? " open" : ""}`}
      aria-label="Main navigation"
      id="sidebar-navigation"
    >

      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-icon">
          <GraduationCap size={30} />
        </div>

        <div className="brand-text">
          <h2>EduManage</h2>
          <span>Student Portal</span>
        </div>
      </div>

      {/* Menu */}
      <nav className="sidebar-menu">
        <p className="menu-heading">MAIN MENU</p>

        <NavLink
          to="/"
          end
          onClick={onNavigate}
          className={({ isActive }) =>
            isActive ? "menu-link active" : "menu-link"
          }
        >
          <LayoutDashboard size={21} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/students"
          onClick={onNavigate}
          className={({ isActive }) =>
            isActive ? "menu-link active" : "menu-link"
          }
        >
          <Users size={21} />
          <span>Students</span>
        </NavLink>

        <NavLink
          to="/about"
          onClick={onNavigate}
          className={({ isActive }) =>
            isActive ? "menu-link active" : "menu-link"
          }
        >
          <Info size={21} />
          <span>About</span>
        </NavLink>

      </nav>

    </aside>
  );
}

export default Sidebar;
