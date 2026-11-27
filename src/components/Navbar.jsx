
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Search, Bell, Menu } from "lucide-react";

const initialNotifications = [
  {
    id: 1,
    title: "New student registered",
    message: "A new student record was added.",
    unread: true,
  },
  {
    id: 2,
    title: "Application pending",
    message: "A student application is waiting for review.",
    unread: true,
  },
  {
    id: 3,
    title: "Student records updated",
    message: "Your student list is up to date.",
    unread: false,
  },
];

function Navbar({ onMenuClick, isMenuOpen }) {
  const [search, setSearch] = useState("");
  const [openDropdown, setOpenDropdown] = useState(null);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [adminMessage, setAdminMessage] = useState("");
  const notificationsRef = useRef(null);
  const adminRef = useRef(null);
  const location = useLocation();
  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target) &&
        adminRef.current &&
        !adminRef.current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleDropdown = (dropdown) => {
    setOpenDropdown((currentDropdown) =>
      currentDropdown === dropdown ? null : dropdown
    );
    setAdminMessage("");
  };

  const markAllNotificationsRead = () => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  const markNotificationRead = (id) => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification
      )
    );
  };

  const getPageDetails = () => {
    const path = location.pathname;

    if (path === "/") {
      return {
        title: "Dashboard Overview",
        subtitle: "Manage your institution and student activities",
      };
    }

    if (path === "/students") {
      return {
        title: "Students Management",
        subtitle: "Manage and view all registered students",
      };
    }

    if (path.startsWith("/students/")) {
      return {
        title: "Student Details",
        subtitle: "View individual student information",
      };
    }

    if (path === "/about") {
      return {
        title: "About EduManage",
        subtitle: "Learn more about our student management portal",
      };
    }

    return {
      title: "EduManage",
      subtitle: "Student Management Portal",
    };
  };

  const page = getPageDetails();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="mobile-menu-btn"
          onClick={onMenuClick}
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          aria-controls="sidebar-navigation"
        >
          <Menu size={23} />
        </button>

        <div className="navbar-title">
          <h2>{page.title}</h2>
          <p>{page.subtitle}</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search anything..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="navbar-dropdown" ref={notificationsRef}>
          <button
            className="notification-btn"
            type="button"
            aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
            aria-haspopup="true"
            aria-expanded={openDropdown === "notifications"}
            onClick={() => toggleDropdown("notifications")}
          >
            <Bell size={21} />
            {unreadCount > 0 && <span className="notification-dot"></span>}
          </button>

          {openDropdown === "notifications" && (
            <section
              className="navbar-dropdown-panel notifications-panel"
              aria-label="Notifications"
            >
              <div className="dropdown-heading">
                <div>
                  <h3>Notifications</h3>
                  <p>
                    {unreadCount
                      ? `${unreadCount} unread`
                      : "You're all caught up"}
                  </p>
                </div>
                {unreadCount > 0 && (
                  <button
                    className="dropdown-text-button"
                    type="button"
                    onClick={markAllNotificationsRead}
                  >
                    Mark all as read
                  </button>
                )}
              </div>

              <div className="notification-list">
                {notifications.map((notification) => (
                  <button
                    className={`notification-item${notification.unread ? " unread" : ""}`}
                    key={notification.id}
                    type="button"
                    onClick={() => markNotificationRead(notification.id)}
                  >
                    <span className="notification-item-dot" aria-hidden="true" />
                    <span>
                      <strong>{notification.title}</strong>
                      <span>{notification.message}</span>
                    </span>
                  </button>
                ))}
              </div>
              <p className="dropdown-demo-note">Sample notifications</p>
            </section>
          )}
        </div>

        <div className="navbar-dropdown" ref={adminRef}>
          <button
            className="profile-avatar"
            type="button"
            aria-label="Admin account"
            aria-haspopup="true"
            aria-expanded={openDropdown === "admin"}
            onClick={() => toggleDropdown("admin")}
          >
            A
          </button>

          {openDropdown === "admin" && (
            <section
              className="navbar-dropdown-panel admin-panel"
              aria-label="Admin account menu"
            >
              <div className="admin-account-summary">
                <div className="profile-avatar">A</div>
                <div>
                  <strong>Administrator</strong>
                  <span>Admin account</span>
                </div>
              </div>
              <div className="admin-menu-actions">
                <button
                  type="button"
                  onClick={() =>
                    setAdminMessage("Profile management is not configured in this demo.")
                  }
                >
                  Profile
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAdminMessage("Account settings are not configured in this demo.")
                  }
                >
                  Settings
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAdminMessage("Sign out is unavailable because authentication is not configured.")
                  }
                >
                  Sign out
                </button>
              </div>
              {adminMessage && (
                <p className="admin-menu-message" role="status">
                  {adminMessage}
                </p>
              )}
            </section>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
