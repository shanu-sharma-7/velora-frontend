import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Login from "./pages/Login";
import ProductDetail from "./pages/ProductDetail";
import Admin from "./pages/Admin";
import Cart from "./pages/Cart";

export default function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <main className="pt-24">

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/men"
            element={<Men />}
          />

          <Route
            path="/women"
            element={<Women />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/product/:id"
            element={<ProductDetail />}
          />

          <Route
            path="/admin"
            element={<Admin />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />

        </Routes>

      </main>

    </BrowserRouter>

  );

}