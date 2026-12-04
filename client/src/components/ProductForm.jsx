import { useState } from "react";
import { Link } from "react-router-dom";
import FormField from "./FormField.jsx";
import StatusMessage from "./StatusMessage.jsx";
import { CATEGORIES, EMOJI_CHOICES, UNITS } from "../constants.js";

// Check the form before sending it. Returns { fieldName: "message" } for each problem.
function validate(values) {
  const errors = {};
  const price = Number(values.price);
  const stock = Number(values.stock);

  if (!values.name.trim()) errors.name = "Please enter a product name.";
  else if (values.name.trim().length > 60) errors.name = "Name must be 60 characters or less.";

  if (!values.category) errors.category = "Please pick an aisle.";

  if (values.price === "" || Number.isNaN(price) || price <= 0) {
    errors.price = "Price must be a number more than 0.";
  }

  if (values.stock === "" || !Number.isInteger(stock) || stock < 0) {
    errors.stock = "Stock must be a whole number (0 or more).";
  }

  if (values.description.length > 200) errors.description = "Description must be 200 characters or less.";

  return errors;
}

// Used by both "Add product" and "Edit product".
// initialValues = the product to edit (empty when adding).
// onSubmit = what the parent page does with the values (POST or PUT).
export default function ProductForm({ initialValues = {}, submitLabel, onSubmit }) {
  const [values, setValues] = useState({
    name: initialValues.name ?? "",
    category: initialValues.category ?? "",
    price: initialValues.price?.toString() ?? "",
    unit: initialValues.unit ?? "piece",
    stock: initialValues.stock?.toString() ?? "",
    emoji: initialValues.emoji ?? "🛒",
    description: initialValues.description ?? "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  // One change handler for all inputs: uses the input's "name" to know which value to update.
  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const problems = validate(values);
    setErrors(problems);
    if (Object.keys(problems).length > 0) return;

    setSaving(true);
    setServerError("");
    try {
      await onSubmit({ ...values, price: Number(values.price), stock: Number(values.stock) });
    } catch (err) {
      setServerError(err.message);
      setSaving(false);
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit} noValidate>
      {serverError && <StatusMessage type="error">{serverError}</StatusMessage>}

      <FormField id="name" label="Product name" error={errors.name}>
        <input
          id="name"
          name="name"
          value={values.name}
          onChange={handleChange}
          maxLength={60}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
      </FormField>

      <div className="form-grid">
        <FormField id="category" label="Aisle (category)" error={errors.category}>
          <select
            id="category"
            name="category"
            value={values.category}
            onChange={handleChange}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? "category-error" : undefined}
          >
            <option value="">Choose an aisle…</option>
            {CATEGORIES.map((aisle) => (
              <option key={aisle.name} value={aisle.name}>
                Aisle {aisle.number} — {aisle.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="emoji" label="Picture (emoji)">
          <select id="emoji" name="emoji" value={values.emoji} onChange={handleChange}>
            {EMOJI_CHOICES.map((emoji) => (
              <option key={emoji} value={emoji}>
                {emoji}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="price" label="Price" error={errors.price}>
          <input
            id="price"
            name="price"
            type="number"
            inputMode="decimal"
            min="0.01"
            step="0.01"
            value={values.price}
            onChange={handleChange}
            aria-invalid={Boolean(errors.price)}
            aria-describedby={errors.price ? "price-error" : undefined}
          />
        </FormField>

        <FormField id="unit" label="Sold per">
          <select id="unit" name="unit" value={values.unit} onChange={handleChange}>
            {UNITS.map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="stock" label="Stock (how many)" error={errors.stock}>
          <input
            id="stock"
            name="stock"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={values.stock}
            onChange={handleChange}
            aria-invalid={Boolean(errors.stock)}
            aria-describedby={errors.stock ? "stock-error" : undefined}
          />
        </FormField>
      </div>

      <FormField
        id="description"
        label="Description (optional)"
        error={errors.description}
        hint={`${values.description.length}/200 characters`}
      >
        <textarea
          id="description"
          name="description"
          rows={3}
          value={values.description}
          onChange={handleChange}
          maxLength={200}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? "description-error" : undefined}
        />
      </FormField>

      <div className="form-actions">
        <button type="submit" className="btn" disabled={saving}>
          {saving ? "Saving…" : submitLabel}
        </button>
        <Link to="/" className="btn btn--ghost">
          Cancel
        </Link>
      </div>
    </form>
  );
}
