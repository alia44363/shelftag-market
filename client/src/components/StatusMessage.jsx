// One box for loading, success, error, info and empty messages.
export default function StatusMessage({ type = "info", children, onClose }) {
  return (
    <div className={`status status--${type}`} role={type === "error" ? "alert" : "status"}>
      {type === "loading" && <span className="spinner" aria-hidden="true" />}
      {type === "empty" && (
        <span className="status__icon" aria-hidden="true">
          🧺
        </span>
      )}
      <span>{children}</span>
      {onClose && (
        <button type="button" className="status__close" onClick={onClose} aria-label="Dismiss message">
          ×
        </button>
      )}
    </div>
  );
}
