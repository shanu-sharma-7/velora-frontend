import { Link } from "react-router-dom";

export default function ProductCard({ p }) {

  return (

    <Link to={`/product/${p._id}`}>

      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition group">

        {/* image */}
        <div className="relative overflow-hidden">

          <img
            src={p.image}
            alt={p.name}
            className="w-full h-420px object-cover group-hover:scale-105 transition duration-500"
          />

          {/* category */}
          <span className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-medium">
            {p.category}
          </span>

          {/* rating */}
          <span className="absolute top-4 right-4 bg-black text-white text-xs px-2 py-1 rounded-full">
            ⭐ 4.8
          </span>

        </div>

        {/* details */}
        <div className="p-5">

          <h2 className="text-2xl font-semibold mb-2">
            {p.name}
          </h2>

          <p className="text-sm text-gray-500 leading-6 mb-4">
            Premium quality fashion for everyday wear.
          </p>

          <div className="flex items-center justify-between">

            {/* price */}
            <div>

              <p className="text-2xl font-bold">
                ₹{p.price}
              </p>

              <p className="text-sm text-green-600 mt-1">
                In Stock
              </p>

            </div>

            {/* button */}
            <button className="bg-black text-white px-4 py-2 rounded-xl text-sm hover:opacity-90 transition">
              View
            </button>

          </div>

        </div>

      </div>

    </Link>

  );

}