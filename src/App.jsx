import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Dashboard from "./pages/Dashboard";
import StockList from "./pages/StockList";
import AddProduct from "./pages/AddProduct";
import VendorRequests from "./pages/VendorRequests";
import Profile from "./pages/Profile";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/supplier/dashboard" replace />} />
        <Route path="/supplier/dashboard" element={<Dashboard />} />
        <Route path="/supplier/stock" element={<StockList />} />
        <Route path="/supplier/add-product" element={<AddProduct />} />
        <Route path="/supplier/requests" element={<VendorRequests />} />
        <Route path="/supplier/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/supplier/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
