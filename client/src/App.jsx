import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import StatusMessage from "./components/StatusMessage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import AddProductPage from "./pages/AddProductPage.jsx";
import EditProductPage from "./pages/EditProductPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { apiRequest } from "./api.js";

export default function App() {
  // The logged-in user ({ id, username }) or null. Passed down to pages as a prop.
  const [user, setUser] = useState(null);
  const [checkingUser, setCheckingUser] = useState(true);
  const { pathname } = useLocation();

  // Start every new page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // On first load, ask the server: is someone already logged in (session cookie)?
  useEffect(() => {
    apiRequest("/api/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setCheckingUser(false));
  }, []);

  async function handleLogout() {
    try {
      await apiRequest("/api/auth/logout", { method: "POST" });
    } catch {
      // Even if the server can't be reached, log out on this screen.
    }
    setUser(null);
  }

  return (
    <>
      <Header user={user} onLogout={handleLogout} />

      <main className="page">
        {checkingUser ? (
          <StatusMessage type="loading">Opening the store…</StatusMessage>
        ) : (
          <Routes>
            <Route path="/" element={<ProductsPage user={user} />} />
            <Route path="/products/new" element={<AddProductPage user={user} />} />
            <Route path="/products/:id/edit" element={<EditProductPage user={user} />} />
            <Route path="/login" element={<LoginPage user={user} onLogin={setUser} />} />
            <Route path="/register" element={<RegisterPage user={user} onLogin={setUser} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </main>

      <footer className="site-footer">
        <p>*** THANK YOU FOR SHOPPING ***</p>
        <p>ShelfTag Market · WAPE semester project</p>
      </footer>
    </>
  );
}
