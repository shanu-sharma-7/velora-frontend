import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {

  const { id } = useParams();

  const [product, setProduct] =
    useState(null);

  const { addToCart } = useCart();

  useEffect(() => {

    async function loadProduct() {

      try {

        const res = await API.get(
          `/products/${id}`
        );

        setProduct(res.data);

      } catch (error) {

        console.log(error);

        alert("Product not found");

      }

    }

    loadProduct();

  }, [id]);

  if (!product) {

    return (

      <div className="h-screen flex items-center justify-center">

        Loading...

      </div>

    );

  }

  function handleAddToCart() {

    addToCart({
      ...product,
      qty: 1,
    });

    alert("Added to cart");

  }

  return (

    <div className="min-h-screen bg-[#f8f8f8] pt-32 pb-20 px-6 md:px-12">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-start">

        {/* image */}
        <div className="bg-white p-5 rounded-2xl">

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-550px object-cover rounded-2xl hover:scale-105 transition"
          />

        </div>

        {/* details */}
        <div>

          <p className="text-sm tracking-[3px] text-gray-500 uppercase mb-3">

            {product.category}

          </p>

          <h1 className="text-4xl font-bold mb-4">

            {product.name}

          </h1>

          {/* rating */}
          <div className="flex items-center gap-2 mb-5">

            <div className="text-yellow-500">
              ★★★★★
            </div>

            <span className="text-gray-500 text-sm">
              (248 reviews)
            </span>

          </div>

          <p className="text-gray-600 leading-7 mb-8">

            Premium fashion made for comfort
            and everyday style.

          </p>

          {/* price */}
          <div className="flex items-center gap-4 mb-8">

            <h2 className="text-4xl font-bold">
              ₹{product.price}
            </h2>

            <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
              In Stock
            </span>

          </div>

          {/* button */}
          <button
            onClick={handleAddToCart}
            className="bg-black text-white px-8 py-3 rounded-xl hover:opacity-90 transition"
          >
            Add To Cart
          </button>

          {/* extra */}
          <div className="grid grid-cols-3 gap-4 mt-12">

            <div className="bg-white p-4 rounded-xl text-center">

              <h3 className="font-medium">
                Free Delivery
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                On all orders
              </p>

            </div>

            <div className="bg-white p-4 rounded-xl text-center">

              <h3 className="font-medium">
                Secure Payment
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                100% safe
              </p>

            </div>

            <div className="bg-white p-4 rounded-xl text-center">

              <h3 className="font-medium">
                Easy Returns
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                7 day return
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}