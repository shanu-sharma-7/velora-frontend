import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-[#f7f7f7] overflow-hidden">

      {/* hero */}
      <section className="relative min-h-screen">

        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d"
          alt="banner"
          className="w-full h-screen object-cover"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="absolute inset-0 flex items-center justify-center px-6 text-white">

          <div className="text-center max-w-3xl">

            <p className="uppercase tracking-[6px] text-sm mb-4">
              Luxury Fashion House
            </p>

            <h1 className="text-5xl md:text-7xl font-bold tracking-[8px]">
              VELORA
            </h1>

            <p className="mt-6 text-gray-200 leading-8 text-base md:text-lg">
              Discover premium fashion crafted with modern style
              and everyday comfort.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">

              <Link
                to="/men"
                className="bg-white text-black px-8 py-3 rounded-full font-medium hover:opacity-90 transition"
              >
                Shop Men
              </Link>

              <Link
                to="/women"
                className="border border-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-black transition"
              >
                Shop Women
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* features */}
      <section className="px-6 md:px-12 py-20">

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition">

            <h3 className="text-2xl font-semibold mb-3">
              Premium Quality
            </h3>

            <p className="text-gray-600 leading-7">
              High-quality fabrics made for comfort and long-lasting style.
            </p>

          </div>

          <div className="bg-black text-white p-8 rounded-3xl shadow-sm hover:shadow-md transition">

            <h3 className="text-2xl font-semibold mb-3">
              Modern Style
            </h3>

            <p className="text-gray-300 leading-7">
              Luxury fashion mixed with modern streetwear vibes.
            </p>

          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition">

            <h3 className="text-2xl font-semibold mb-3">
              Fast Delivery
            </h3>

            <p className="text-gray-600 leading-7">
              Secure worldwide shipping with premium packaging.
            </p>

          </div>

        </div>

      </section>

      {/* categories */}
      <section className="px-6 md:px-12 pb-24">

        <div className="mb-12">

          <p className="uppercase tracking-[5px] text-sm text-gray-500">
            Collections
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-2">
            Explore Categories
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* men */}
          <Link
            to="/men"
            className="relative h-500px rounded-3xl overflow-hidden group"
          >

            <img
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
              alt="men"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition"></div>

            <div className="absolute bottom-8 left-8 text-white">

              <p className="text-sm tracking-[3px] mb-2">
                NEW ARRIVALS
              </p>

              <h2 className="text-4xl font-bold">
                MEN
              </h2>

            </div>

          </Link>

          {/* women */}
          <Link
            to="/women"
            className="relative h-500px rounded-3xl overflow-hidden group"
          >

            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
              alt="women"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition"></div>

            <div className="absolute bottom-8 left-8 text-white">

              <p className="text-sm tracking-[3px] mb-2">
                TRENDING
              </p>

              <h2 className="text-4xl font-bold">
                WOMEN
              </h2>

            </div>

          </Link>

        </div>

      </section>

      {/* bottom */}
      <section className="bg-black text-white py-24 px-6 text-center">

        <p className="uppercase tracking-[5px] text-sm text-gray-400 mb-4">
          Velora Experience
        </p>

        <h2 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl mx-auto">
          Fashion is more than clothing.
        </h2>

        <p className="text-gray-400 mt-8 max-w-2xl mx-auto text-lg leading-8">
          Upgrade your wardrobe with premium essentials
          designed for modern luxury.
        </p>

      </section>

    </div>
  );
}