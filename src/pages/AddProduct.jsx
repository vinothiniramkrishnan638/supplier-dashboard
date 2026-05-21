import { useState, useEffect, useRef } from "react";
import Layout from "../components/Layout/Layout";
import ProductTable from "../components/ProductTable/ProductTable";
import { products as initialProducts, categories } from "../data/dummyData";
import "./AddProduct.css";

function AddProduct() {
  const [products, setProducts] = useState(initialProducts);
  const [successMsg, setSuccessMsg] = useState("");
  const [errors, setErrors] = useState({});

  const nameRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    category: "",
    stock: "",
    price: "",
    status: "In Stock",
    image: "",
  });

  useEffect(() => {
    if (nameRef.current) {
      nameRef.current.focus();
    }
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Product name is required.";
    if (!form.category) newErrors.category = "Please select a category.";
    if (!form.stock || isNaN(form.stock) || Number(form.stock) < 0)
      newErrors.stock = "Enter a valid stock quantity.";
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0)
      newErrors.price = "Enter a valid price.";
    return newErrors;
  };

  const handleSubmit = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: form.name,
      category: form.category,
      stock: Number(form.stock),
      price: Number(form.price),
      status: form.status,
      image:
        form.image ||
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=60&h=60&fit=crop",
    };

    setProducts((prev) => [newProduct, ...prev]);
    setForm({ name: "", category: "", stock: "", price: "", status: "In Stock", image: "" });
    setSuccessMsg(`"${newProduct.name}" added successfully!`);
    setTimeout(() => setSuccessMsg(""), 3000);

    if (nameRef.current) nameRef.current.focus();
  };

  const handleReset = () => {
    setForm({ name: "", category: "", stock: "", price: "", status: "In Stock", image: "" });
    setErrors({});
    if (nameRef.current) nameRef.current.focus();
  };

  const handleDeleteFromTable = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <Layout activePage="add-product" pageTitle="Add Product">
      <div className="addproduct-page">
        <div className="page-header">
          <h2 className="page-title">Add Product</h2>
          <p className="page-sub">Fill in the details to add a new product to your inventory</p>
        </div>

        <div className="addproduct-layout">
          <div className="form-panel">
            <h3 className="form-panel-title">Product Details</h3>

            {successMsg && (
              <div className="success-toast">
                <span>✓</span>
                <span>{successMsg}</span>
              </div>
            )}

            <div className="form-grid">
              <div className="form-group full-width">
                <label className="form-label">Product Name *</label>
                <input
                  ref={nameRef}
                  type="text"
                  name="name"
                  className={`form-input ${errors.name ? "input-error" : ""}`}
                  placeholder="Enter product name"
                  value={form.name}
                  onChange={handleChange}
                />
                {errors.name && <span className="error-msg">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Category *</label>
                <select
                  name="category"
                  className={`form-input form-select ${errors.category ? "input-error" : ""}`}
                  value={form.category}
                  onChange={handleChange}
                >
                  <option value="">-- Select category --</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && <span className="error-msg">{errors.category}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  name="status"
                  className="form-input form-select"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Low Stock">Low Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Stock Quantity *</label>
                <input
                  type="number"
                  name="stock"
                  className={`form-input ${errors.stock ? "input-error" : ""}`}
                  placeholder="0"
                  value={form.stock}
                  onChange={handleChange}
                  min="0"
                />
                {errors.stock && <span className="error-msg">{errors.stock}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Price (₹) *</label>
                <input
                  type="number"
                  name="price"
                  className={`form-input ${errors.price ? "input-error" : ""}`}
                  placeholder="0.00"
                  value={form.price}
                  onChange={handleChange}
                  min="0"
                />
                {errors.price && <span className="error-msg">{errors.price}</span>}
              </div>

              <div className="form-group full-width">
                <label className="form-label">Image URL (optional)</label>
                <input
                  type="text"
                  name="image"
                  className="form-input"
                  placeholder="https://example.com/image.jpg"
                  value={form.image}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-actions">
              <button className="btn-reset" onClick={handleReset}>
                Reset
              </button>
              <button className="btn-submit" onClick={handleSubmit}>
                Add Product
              </button>
            </div>
          </div>
        </div>

        <div className="section-divider">
          <h3 className="section-title">All Products ({products.length})</h3>
        </div>

        <ProductTable
          products={products}
          onDelete={handleDeleteFromTable}
          onEdit={(p) => alert(`Edit: ${p.name}`)}
          onView={(p) => alert(`View: ${p.name}`)}
        />
      </div>
    </Layout>
  );
}

export default AddProduct;
