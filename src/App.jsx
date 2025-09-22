import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Brands from "./pages/Brands";
import BrandPage from "./pages/BrandPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserCabinet from "./pages/UserCabinet"; 
import "./styles/global.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PrivateRoute from "./components/PrivateRoute";

import { AuthProvider } from "./AuthContext";
import { CartProvider } from "./CartContext";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Header />
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />
            <Route
              path="/brands"
              element={
                <PrivateRoute>
                  <Brands />
                </PrivateRoute>
              }
            />
            <Route
              path="/brands/:brandName"
              element={
                <PrivateRoute>
                  <BrandPage />
                </PrivateRoute>
              }
            />

            <Route
              path="/UserCabinet"
              element={
                <PrivateRoute>
                  <UserCabinet />
                </PrivateRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <PrivateRoute role="admin">
                  <AdminDashboard />
                </PrivateRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
          <ToastContainer position="top-right" autoClose={3000} />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
