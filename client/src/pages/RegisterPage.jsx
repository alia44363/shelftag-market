import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ReceiptCard from "../components/ReceiptCard.jsx";
import FormField from "../components/FormField.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import { apiRequest } from "../api.js";

// Same rules as the server, so the user sees problems before sending.
function validate({ username, password, confirmPassword }) {
  const errors = {};
  if (!/^[a-zA-Z0-9_]{3,20}$/.test(username.trim())) {
    errors.username = "Use 3–20 letters, numbers or _ (no spaces).";
  }
  if (password.length < 8 || password.length > 72) {
    errors.password = "Password must be 8–72 characters.";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "The passwords don't match.";
  }
  return errors;
}

export default function RegisterPage({ user, onLogin }) {
  const navigate = useNavigate();
  const [values, setValues] = useState({ username: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) {
    return (
      <StatusMessage type="info">
        You are logged in as {user.username}. <Link to="/">Go to the products</Link>
      </StatusMessage>
    );
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const problems = validate(values);
    setErrors(problems);
    if (Object.keys(problems).length > 0) return;

    setBusy(true);
    setServerError("");
    try {
      const data = await apiRequest("/api/auth/register", {
        method: "POST",
        body: { username: values.username, password: values.password },
      });
      navigate("/", { state: { message: `Welcome to ShelfTag Market, ${data.user.username}!` } });
      onLogin(data.user); // registering also logs you in
    } catch (err) {
      setServerError(err.message);
      setBusy(false);
    }
  }

  return (
    <ReceiptCard
      title="*** Register ***"
      subtitle="Get an account to add your own products."
      footer={
        <>
          Already have an account? <Link to="/login">Log in</Link>
        </>
      }
    >
      <form className="receipt__form" onSubmit={handleSubmit} noValidate>
        {serverError && <StatusMessage type="error">{serverError}</StatusMessage>}

        <FormField id="register-username" label="Username" error={errors.username} hint="3–20 letters, numbers or _">
          <input
            id="register-username"
            name="username"
            autoComplete="username"
            value={values.username}
            onChange={handleChange}
            aria-invalid={Boolean(errors.username)}
            aria-describedby={errors.username ? "register-username-error" : undefined}
          />
        </FormField>

        <FormField id="register-password" label="Password" error={errors.password} hint="At least 8 characters">
          <input
            id="register-password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={values.password}
            onChange={handleChange}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "register-password-error" : undefined}
          />
        </FormField>

        <FormField id="register-confirm" label="Confirm password" error={errors.confirmPassword}>
          <input
            id="register-confirm"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            value={values.confirmPassword}
            onChange={handleChange}
            aria-invalid={Boolean(errors.confirmPassword)}
            aria-describedby={errors.confirmPassword ? "register-confirm-error" : undefined}
          />
        </FormField>

        <button type="submit" className="btn btn--full" disabled={busy}>
          {busy ? "Creating account…" : "Create account"}
        </button>
      </form>
    </ReceiptCard>
  );
}
