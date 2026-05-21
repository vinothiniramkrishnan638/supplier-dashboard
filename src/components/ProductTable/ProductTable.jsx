import { useCallback } from "react";
import "./ProductTable.css";

const ViewIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const DeleteIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6"/>
    <path d="M14 11v6"/>
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
);

function ProductTable({ products, onEdit, onDelete, onView }) {
  const handleEdit = useCallback(
    (product) => { if (onEdit) onEdit(product); },
    [onEdit]
  );

  const handleDelete = useCallback(
    (id) => { if (onDelete) onDelete(id); },
    [onDelete]
  );

  const handleView = useCallback(
    (product) => { if (onView) onView(product); },
    [onView]
  );

  const getStatusClass = (status) => {
    if (status === "In Stock") return "status-in";
    if (status === "Low Stock") return "status-low";
    if (status === "Out of Stock") return "status-out";
    return "";
  };

  if (products.length === 0) {
    return (
      <div className="table-empty">
        <p className="empty-text">No products found</p>
        <p className="empty-sub">Add your first product to get started</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="product-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="table-row">
              <td>
                <div className="product-cell">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-img"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/50x50/1e293b/64748b?text=IMG";
                    }}
                  />
                  <span className="product-name">{product.name}</span>
                </div>
              </td>
              <td>
                <span className="category-tag">{product.category}</span>
              </td>
              <td>
                <span className="stock-count">{product.stock}</span>
              </td>
              <td>
                <span className="price-cell">₹{product.price.toLocaleString()}</span>
              </td>
              <td>
                <span className={`status-badge ${getStatusClass(product.status)}`}>
                  {product.status}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    className="action-btn view-btn"
                    onClick={() => handleView(product)}
                    title="View"
                  >
                    <ViewIcon />
                  </button>
                  <button
                    className="action-btn edit-btn"
                    onClick={() => handleEdit(product)}
                    title="Edit"
                  >
                    <EditIcon />
                  </button>
                  <button
                    className="action-btn delete-btn"
                    onClick={() => handleDelete(product.id)}
                    title="Delete"
                  >
                    <DeleteIcon />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;