
import {
  useState,
  useEffect,
  useCallback,
  useRef
} from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  matchPath
} from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import OfflinePage from "./pages/OfflinePage";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import About from "./pages/About";

import { StudentProvider } from "./data/studentContext";

function AppContent() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [checking, setChecking] = useState(true);

  const isOnlineRef = useRef(navigator.onLine);
  const checkInProgressRef = useRef(false);

  // Get the current URL
  const location = useLocation();

  // Check whether the URL is a valid application route
  const isKnownRoute =
    location.pathname === "/" ||
    location.pathname === "/students" ||
    location.pathname === "/about" ||
    Boolean(matchPath("/students/:id", location.pathname));

  const updateOnlineStatus = useCallback((online) => {
    isOnlineRef.current = online;
    setIsOnline(online);
  }, []);

  // Check internet connection
  const checkInternet = useCallback(async (showChecking = false) => {
    if (checkInProgressRef.current) return;

    checkInProgressRef.current = true;

    if (!navigator.onLine) {
      updateOnlineStatus(false);
      setChecking(false);
      checkInProgressRef.current = false;
      return;
    }

    const showProgress = showChecking || !isOnlineRef.current;

    if (showProgress) {
      setChecking(true);
    }

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 5000);

    try {
      await fetch(
        `https://www.google.com/generate_204?t=${Date.now()}`,
        {
          mode: "no-cors",
          cache: "no-store",
          signal: controller.signal
        }
      );

      updateOnlineStatus(navigator.onLine);

    } catch {
      updateOnlineStatus(false);

    } finally {
      clearTimeout(timeout);

      if (showProgress) {
        setChecking(false);
      }

      checkInProgressRef.current = false;
    }
  }, [updateOnlineStatus]);

  // Listen for internet connection changes
  useEffect(() => {
    const handleOnline = () => {
      checkInternet(true);
    };

    const handleOffline = () => {
      updateOnlineStatus(false);
      setChecking(false);
    };

    const initialCheck = setTimeout(() => {
      checkInternet(true);
    }, 0);

    const interval = setInterval(() => {
      checkInternet();
    }, 15000);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      clearTimeout(initialCheck);
      clearInterval(interval);

      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [checkInternet, updateOnlineStatus]);

  // STEP 1: Show 404 for an unknown URL
  if (!isKnownRoute) {
    return <NotFound />;
  }

  // STEP 2: Show Offline Page for valid routes without internet
  if (!isOnline) {
    return (
      <OfflinePage
        isChecking={checking}
        onRetry={() => checkInternet(true)}
      />
    );
  }

  // STEP 3: Show normal application pages
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Home />} />

        <Route path="students" element={<Students />} />

        <Route
          path="students/:id"
          element={<StudentDetails />}
        />

        <Route path="about" element={<About />} />
      </Route>

      {/* 404 NOT FOUND ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <StudentProvider>
        <AppContent />
      </StudentProvider>
    </BrowserRouter>
  );
}

export default App;
