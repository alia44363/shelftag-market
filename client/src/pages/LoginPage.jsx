import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ReceiptCard from "../components/ReceiptCard.jsx";
import FormField from "../components/FormField.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import { apiRequest } from "../api.js";

export default function LoginPage({ user, onLogin }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Already logged in? Say so instead of showing the form.
  if (user) {
    return (
      <StatusMessage type="info">
        You are logged in as {user.username}. <Link to="/">Go to the products</Link>
      </StatusMessage>
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!username.trim() || !password) {
      setError("Please enter your username and password.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      const data = await apiRequest("/api/auth/login", {
        method: "POST",
        body: { username, password },
      });
      navigate("/", { state: { message: `Welcome back, ${data.user.username}!` } });
      onLogin(data.user); // tell App who is logged in
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <ReceiptCard
      title="*** Log in ***"
      subtitle="Welcome back, shopper."
      footer={
        <>
          New here? <Link to="/register">Create an account</Link>
        </>
      }
    >
      <form className="receipt__form" onSubmit={handleSubmit} noValidate>
        {error && <StatusMessage type="error">{error}</StatusMessage>}

        <FormField id="login-username" label="Username">
          <input
            id="login-username"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </FormField>

        <FormField id="login-password" label="Password">
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </FormField>

        <button type="submit" className="btn btn--full" disabled={busy}>
          {busy ? "Checking…" : "Log in"}
        </button>
      </form>
    </ReceiptCard>
  );
}
