import { RefreshCw, WifiOff } from "lucide-react";

function OfflinePage({ isChecking, onRetry }) {
  return (
    <main className="offline-page">
      <section className="offline-card" aria-labelledby="offline-title">
        <div className="offline-illustration" aria-hidden="true">
          <div className="offline-icon-circle">
            <WifiOff size={54} strokeWidth={1.7} />
          </div>
          <span className="offline-signal signal-one" />
          <span className="offline-signal signal-two" />
          <span className="offline-signal signal-three" />
        </div>

        <span className="offline-eyebrow">CONNECTION INTERRUPTED</span>
        <h1 id="offline-title">No Internet Connection</h1>
        <h2 id="offline-title">404 pages not found</h2>
        <p className="offline-description">
          We can’t reach the internet right now. Check your connection and try
          again.
        </p>

        <div className="offline-connection-status" role="status" aria-live="polite">
          <span className={isChecking ? "connection-indicator checking" : "connection-indicator"} />
          <span>
            {isChecking
              ? "Checking connection..."
              : navigator.onLine
                ? "Network available, internet unreachable"
                : "Your device is offline"}
          </span>
        </div>

        <button
          className="primary-btn offline-retry-button"
          type="button"
          onClick={onRetry}
          disabled={isChecking}
        >
          <RefreshCw size={17} className={isChecking ? "retry-spinning" : ""} />
          {isChecking ? "Checking Connection" : "Retry Connection"}
        </button>

        <p className="offline-auto-detect">
          We’ll automatically reconnect when your internet returns.
        </p>
      </section>
    </main>
  );
}

export default OfflinePage;
