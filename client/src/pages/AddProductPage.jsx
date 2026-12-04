import { Link, useNavigate } from "react-router-dom";
import AisleSign from "../components/AisleSign.jsx";
import ProductForm from "../components/ProductForm.jsx";
import StatusMessage from "../components/StatusMessage.jsx";
import { apiRequest } from "../api.js";

export default function AddProductPage({ user }) {
  const navigate = useNavigate();

  if (!user) {
    return (
      <StatusMessage type="info">
        Please <Link to="/login">log in</Link> to add products.
      </StatusMessage>
    );
  }

  async function handleCreate(values) {
    const product = await apiRequest("/api/products", { method: "POST", body: values });
    navigate("/", { state: { message: `"${product.name}" is now on the shelf.` } });
  }

  return (
    <>
      <AisleSign number="+" title="Add a product" subtitle="Fill in the label. You can edit it later." />
      <ProductForm submitLabel="Put it on the shelf" onSubmit={handleCreate} />
    </>
  );
}
