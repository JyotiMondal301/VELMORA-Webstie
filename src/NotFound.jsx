interface NotFoundProps {
  onGoHome?: () => void;
}

export default function NotFound({ onGoHome }: NotFoundProps) {
  const handleHome = () => {
    if (onGoHome) {
      onGoHome();
    } else {
      window.location.href = "/";
    }
  };

  return (
    <main style={{ minHeight: "70vh", display: "grid", placeItems: "center", padding: "2rem", textAlign: "center" }}>
      <div>
        <p style={{ fontSize: "0.9rem", opacity: 0.7, marginBottom: "0.5rem" }}>ERROR 404</p>
        <h1 style={{ fontSize: "2.25rem", marginBottom: "0.75rem" }}>Page Not Found</h1>
        <p style={{ opacity: 0.8, maxWidth: "420px", margin: "0 auto 1.5rem" }}>
          The page you are looking for does not exist or may have been moved.
        </p>
        <button
          type="button"
          onClick={handleHome}
          style={{ padding: "0.65rem 1.25rem", borderRadius: "8px", cursor: "pointer" }}
        >
          Back to Home
        </button>
      </div>
    </main>
  );
}
