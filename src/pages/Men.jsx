import { useEffect, useState } from "react";
import API from "../api";
import ProductCard from "../components/ProductCard";

export default function Men() {

  const [products, setProducts] =
    useState([]);

  useEffect(() => {

    async function loadProducts() {

      try {

        const res = await API.get(
          "/products"
        );

        const menProducts =
          res.data.filter((item) => {

            return item.category === "MEN";

          });

        setProducts(menProducts);

      } catch (error) {

        console.log(error);

      }

    }

    loadProducts();

  }, []);

  return (

    <div className="min-h-screen bg-[#f8f8f8]">

      {/* top */}
      <div className="pt-32 pb-14 px-6 text-center">

        <p className="text-sm tracking-[5px] text-gray-500 mb-3">
          NEW ARRIVALS
        </p>

        <h1 className="text-4xl md:text-5xl font-bold">
          MEN COLLECTION
        </h1>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">

          Discover premium fashion made for
          comfort and everyday style.

        </p>

      </div>

      {/* products */}
      <div className="px-6 md:px-10 pb-20">

        {products.length === 0 ? (

          <div className="flex items-center justify-center h-300px">

            <h2 className="text-xl text-gray-400">
              No products found
            </h2>

          </div>

        ) : (

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">

            {products.map((p) => (

              <div
                key={p._id}
                className="hover:-translate-y-1 transition"
              >

                <ProductCard p={p} />

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}