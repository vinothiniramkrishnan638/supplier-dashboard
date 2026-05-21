import { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";
import ProductTable from "../components/ProductTable/ProductTable";
import { products as initialProducts } from "../data/dummyData";
import "./StockList.css";

function StockList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [viewProduct, setViewProduct] = useState(null);

  useEffect(() => {
    setProducts(initialProducts);
  }, []);

  const handleDelete = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (confirmed) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleEdit = (product) => {
    alert(`Edit product: ${product.name}\n(Connect to Add Product form in next milestone)`);
  };

  const handleView = (product) => {
    setViewProduct(product);
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === "All" || p.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statusOptions = ["All", "In Stock", "Low Stock", "Out of Stock"];

  return (
    <Layout activePage="stock" pageTitle="Stock List">
      <div className="stock-page">
        <div className="stock-header">
          <div>
            <h2 className="page-title">Stock List</h2>
            <p className="page-sub">{products.length} total products</p>
          </div>
        </div>

        <div className="stock-controls">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search by name or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-tabs">
            {statusOptions.map((option) => (
              <button
                key={option}
                className={`filter-tab ${filterStatus === option ? "active" : ""}`}
                onClick={() => setFilterStatus(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <ProductTable
          products={filteredProducts}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onView={handleView}
        />

        {viewProduct && (
          <div className="modal-overlay" onClick={() => setViewProduct(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="modal-title">Product Details</h3>
                <button className="modal-close" onClick={() => setViewProduct(null)}>✕</button>
              </div>
              <div className="modal-body">
                <img
                  src={viewProduct.image}
                  alt={viewProduct.name}
                  className="modal-img"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/100x100/1e293b/64748b?text=IMG";
                  }}
                />
                <div className="modal-details">
                  {[
                    { label: "Product Name", value: viewProduct.name },
                    { label: "Category", value: viewProduct.category },
                    { label: "Stock", value: `${viewProduct.stock} units` },
                    { label: "Price", value: `₹${viewProduct.price.toLocaleString()}` },
                    { label: "Status", value: viewProduct.status },
                  ].map((row, i) => (
                    <div key={i} className="modal-row">
                      <span className="modal-key">{row.label}</span>
                      <span className="modal-val">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default StockList;
