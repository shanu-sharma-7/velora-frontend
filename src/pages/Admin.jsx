import { useEffect, useState } from "react";
import API from "../api";

export default function Admin() {

  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: "",
    category: "MEN",
    countInStock: 10,
  });

  const [products, setProducts] = useState([]);

  const [editingId, setEditingId] = useState(null);

  async function fetchProducts() {

    const res = await API.get("/products");

    setProducts(res.data);

  }

  useEffect(() => {

    fetchProducts();

  }, []);

  async function handleSubmit(e) {

    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    try {

      const data = {
        ...product,
        price: Number(product.price),
      };

      if (editingId) {

        await API.put(`/products/${editingId}`, data);

        alert("Product updated");

      } else {

        await API.post("/products", data);

        alert("Product added");

      }

      setProduct({
        name: "",
        price: "",
        image: "",
        category: "MEN",
        countInStock: 10,
      });

      setEditingId(null);

      fetchProducts();

    } catch (error) {

      alert("Something went wrong");

    }

  }

  async function deleteProduct(id) {

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    await API.delete(`/products/${id}`);

    fetchProducts();

  }

  function handleEdit(item) {

    setEditingId(item._id);

    setProduct({
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category,
      countInStock: item.countInStock,
    });

  }

  return (

    <div className="min-h-screen bg-gray-100 p-6 md:p-10">

      <h1 className="text-3xl font-semibold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* form */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">

          <h2 className="text-xl mb-4">
            {editingId ? "Edit Product" : "Add Product"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3"
          >

            <input
              type="text"
              placeholder="Product Name"
              value={product.name}
              onChange={(e) =>
                setProduct({
                  ...product,
                  name: e.target.value,
                })
              }
              className="border p-2 rounded-lg outline-none"
            />

            <input
              type="number"
              placeholder="Price"
              value={product.price}
              onChange={(e) =>
                setProduct({
                  ...product,
                  price: e.target.value,
                })
              }
              className="border p-2 rounded-lg outline-none"
            />

            <input
              type="text"
              placeholder="Image URL"
              value={product.image}
              onChange={(e) =>
                setProduct({
                  ...product,
                  image: e.target.value,
                })
              }
              className="border p-2 rounded-lg outline-none"
            />

            <select
              value={product.category}
              onChange={(e) =>
                setProduct({
                  ...product,
                  category: e.target.value,
                })
              }
              className="border p-2 rounded-lg outline-none"
            >

              <option value="MEN">
                MEN
              </option>

              <option value="WOMEN">
                WOMEN
              </option>

            </select>

            <button className="bg-black text-white py-2 rounded-lg hover:opacity-90 transition">

              {editingId ? "Update Product" : "Add Product"}

            </button>

          </form>

        </div>

        {/* products */}
        <div className="md:col-span-2">

          <h2 className="text-xl mb-4">
            All Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {products.map((p) => (

              <div
                key={p._id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm"
              >

                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-48 object-cover"
                />

                <div className="p-4">

                  <h3 className="font-medium mb-1">
                    {p.name}
                  </h3>

                  <p className="text-gray-500 mb-4">
                    ₹{p.price}
                  </p>

                  <div className="flex gap-2">

                    <button
                      onClick={() => handleEdit(p)}
                      className="flex-1 bg-blue-500 text-white py-1 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteProduct(p._id)}
                      className="flex-1 bg-red-500 text-white py-1 rounded-lg"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );

}