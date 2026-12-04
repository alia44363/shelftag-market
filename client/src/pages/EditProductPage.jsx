import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import AisleSign from "../components/AisleSign.jsx";
import ProductForm from "../components/ProductForm.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import { apiRequest } from "../api.js";

export default function EditProductPage({ user }) {
  const { id } = useParams(); // the :id part of /products/:id/edit
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load this one product from the API.
  useEffect(() => {
    apiRequest(`/api/products/${id}`)
      .then((data) => setProduct(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (!user) {
    return (
      <StatusMessage type="info">
        Please <Link to="/login">log in</Link> to edit products.
      </StatusMessage>
    );
  }
  if (loading) return <StatusMessage type="loading">Finding the product…</StatusMessage>;
  if (error) return <StatusMessage type="error">{error}</StatusMessage>;

  // The page also checks the owner, but the server is what really protects the data.
  if (product.owner?._id !== user.id) {
    return <StatusMessage type="error">You can only edit products you added.</StatusMessage>;
  }

  async function handleUpdate(values) {
    const updated = await apiRequest(`/api/products/${id}`, { method: "PUT", body: values });
    navigate("/", { state: { message: `"${updated.name}" was updated.` } });
  }

  return (
    <>
      <AisleSign number="✎" title={`Edit: ${product.name}`} subtitle="Change the label and save." />
      <ProductForm initialValues={product} submitLabel="Save changes" onSubmit={handleUpdate} />
    </>
  );
}
