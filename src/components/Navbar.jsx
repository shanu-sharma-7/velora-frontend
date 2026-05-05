import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const location = useLocation();

  const { cart } = useCart();

  const totalItems = cart.reduce((total, item) => {
    return total + item.qty;
  }, 0);

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
      setIsLoggedIn(true);
    }

  }, []);

  function handleLogout() {

    localStorage.removeItem("token");

    window.location.reload();

  }

  function navLink(path) {

    if (location.pathname === path) {
      return "text-black font-semibold text-sm";
    }

    return "text-gray-500 hover:text-black text-sm transition";

  }

  return (

    <div className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-gray-200">

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">

        {/* logo */}
        <Link
          to="/"
          className="text-3xl font-bold tracking-[5px]"
        >
          VELORA
        </Link>

        {/* links */}
        <div className="flex items-center gap-8">

          <Link
            to="/"
            className={navLink("/")}
          >
            HOME
          </Link>

          <Link
            to="/men"
            className={navLink("/men")}
          >
            MEN
          </Link>

          <Link
            to="/women"
            className={navLink("/women")}
          >
            WOMEN
          </Link>

        </div>

        {/* right side */}
        <div className="flex items-center gap-4">

          {/* cart */}
          <Link
            to="/cart"
            className={`${navLink("/cart")} relative`}
          >

            CART

            {totalItems > 0 && (

              <span className="absolute -top-2 -right-4 bg-black text-white text-[10px] min-w-18px h-18px px-1 rounded-full flex items-center justify-center">
                {totalItems}
              </span>

            )}

          </Link>

          {/* admin */}
          {isLoggedIn && (

            <Link
              to="/admin"
              className="text-sm text-gray-600 hover:text-black transition"
            >
              ADMIN
            </Link>

          )}

          {/* auth */}
          {isLoggedIn ? (

            <button
              onClick={handleLogout}
              className="bg-black text-white px-5 py-2 rounded-full hover:opacity-90 transition"
            >
              Logout
            </button>

          ) : (

            <Link
              to="/login"
              className="border border-black px-5 py-2 rounded-full hover:bg-black hover:text-white transition"
            >
              Login
            </Link>

          )}

        </div>

      </div>

    </div>

  );
}