import { useEffect, useState } from "react";
import API from "../api";
import ProductCard from "../components/ProductCard";

export default function Women() {

  const [products, setProducts] =
    useState([]);

  useEffect(() => {

    async function loadProducts() {

      try {

        const res = await API.get(
          "/products"
        );

        const womenProducts =
          res.data.filter((item) => {

            return item.category === "WOMEN";

          });

        setProducts(womenProducts);

      } catch (error) {

        console.log(error);

      }

    }

    loadProducts();

  }, []);

  return (

    <div className="pt-28 px-6 md:px-10 min-h-screen bg-[#f8f8f8]">

      {/* top */}
      <div className="mb-10">

        <h1 className="text-4xl font-semibold mb-3">
          WOMEN COLLECTION
        </h1>

        <p className="text-gray-500">
          Explore the latest women's fashion collection.
        </p>

      </div>

      {/* products */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {products.map((p) => (

          <div
            key={p._id}
            className="hover:-translate-y-1 transition"
          >

            <ProductCard p={p} />

          </div>

        ))}

      </div>

    </div>

  );

}