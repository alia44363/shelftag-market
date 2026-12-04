import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AisleSign from "../components/AisleSign.jsx";
import FilterBar from "../components/FilterBar.jsx";
import ProductList from "../components/ProductList.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import { apiRequest } from "../api.js";
import { SORT_OPTIONS, getAisle } from "../constants.js";

// Main page: loads all products from the API, then filters and sorts them.
export default function ProductsPage({ user }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // The three controls. All three are applied together below.
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("name-asc");

  // Load products once when the page opens.
  useEffect(() => {
    apiRequest("/api/products")
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Other pages can send a one-time message here (e.g. "Product added").
  // Show it, then clear it from history so it doesn't come back on refresh.
  useEffect(() => {
    if (location.state?.message) {
      setNotice(location.state.message);
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  async function handleDelete(product) {
    if (!window.confirm(`Delete "${product.name}" from the store?`)) return;

    setError("");
    try {
      await apiRequest(`/api/products/${product._id}`, { method: "DELETE" });
      // Remove it from the list on screen too.
      setProducts((current) => current.filter((item) => item._id !== product._id));
      setNotice(`"${product.name}" was removed from the shelf.`);
    } catch (err) {
      setError(err.message);
    }
  }

  // Search + aisle filter + sort, all working on the same list at the same time.
  const searchText = search.trim().toLowerCase();
  const sortOption = SORT_OPTIONS.find((option) => option.value === sortBy);
  const visibleProducts = products
    .filter((product) => category === "All" || product.category === category)
    .filter((product) => product.name.toLowerCase().includes(searchText))
    .sort(sortOption.compare); // filter() made a new array, so sorting it doesn't change state

  const aisle = category === "All" ? null : getAisle(category);
  const loadFailed = Boolean(error) && products.length === 0;

  return (
    <>
      <AisleSign
        number={aisle ? aisle.number : "🛒"}
        title={aisle ? aisle.name : "All aisles"}
        subtitle={loading ? "Stocking the shelves…" : `Showing ${visibleProducts.length} of ${products.length} products`}
      />

      {notice && (
        <StatusMessage type="success" onClose={() => setNotice("")}>
          {notice}
        </StatusMessage>
      )}
      {error && (
        <StatusMessage type="error" onClose={() => setError("")}>
          {error}
        </StatusMessage>
      )}

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {loading && <StatusMessage type="loading">Stocking the shelves…</StatusMessage>}

      {!loading && !loadFailed && (
        <ProductList
          products={visibleProducts}
          user={user}
          onDelete={handleDelete}
          emptyMessage={
            products.length === 0
              ? "The shelves are empty. Log in and add the first product!"
              : "No products match your search in this aisle."
          }
        />
      )}
    </>
  );
}
