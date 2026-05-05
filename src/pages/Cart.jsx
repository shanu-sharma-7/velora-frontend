import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Cart() {

  const { cart, removeFromCart } = useCart();

  const [paymentMethod, setPaymentMethod] =
    useState("COD");

  const [cardNumber, setCardNumber] =
    useState("");

  const [cardName, setCardName] =
    useState("");

  const [expiry, setExpiry] =
    useState("");

  const [cvv, setCvv] =
    useState("");

  const [upi, setUpi] =
    useState("");

  function increaseQty(id) {

    const updatedCart = cart.map((item) => {

      if (item._id === id) {

        return {
          ...item,
          qty: item.qty + 1,
        };

      }

      return item;

    });

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    window.location.reload();

  }

  function decreaseQty(id) {

    const updatedCart = cart.map((item) => {

      if (item._id === id) {

        return {
          ...item,
          qty: item.qty > 1
            ? item.qty - 1
            : 1,
        };

      }

      return item;

    });

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    window.location.reload();

  }

  const total = cart.reduce((total, item) => {

    return total + item.price * item.qty;

  }, 0);

  function handleOrder() {

    if (
      paymentMethod === "UPI" &&
      !upi
    ) {
      alert("Enter UPI ID");
      return;
    }

    if (paymentMethod === "CARD") {

      if (
        !cardNumber ||
        !cardName ||
        !expiry ||
        !cvv
      ) {
        alert("Enter card details");
        return;
      }

    }

    alert(
      `Order placed using ${paymentMethod}`
    );

  }

  return (

    <div className="max-w-7xl mx-auto pt-32 px-6 md:px-10">

      <h1 className="text-4xl font-bold mb-10">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (

        <div className="text-center py-20">

          <h2 className="text-2xl">
            Your cart is empty
          </h2>

        </div>

      ) : (

        <div className="grid lg:grid-cols-3 gap-8">

          {/* products */}
          <div className="lg:col-span-2 grid gap-5">

            {cart.map((item) => (

              <div
                key={item._id}
                className="border rounded-2xl p-5 flex justify-between items-center bg-white"
              >

                <div className="flex items-center gap-5">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 object-cover rounded-xl"
                  />

                  <div>

                    <h2 className="text-xl font-semibold">
                      {item.name}
                    </h2>

                    <p className="text-gray-500 mt-1">
                      {item.category}
                    </p>

                    <p className="mt-2 font-medium">
                      ₹{item.price}
                    </p>

                    {/* qty */}
                    <div className="flex items-center gap-3 mt-4">

                      <button
                        onClick={() =>
                          decreaseQty(item._id)
                        }
                        className="w-9 h-9 border rounded-full"
                      >
                        -
                      </button>

                      <span>
                        {item.qty}
                      </span>

                      <button
                        onClick={() =>
                          increaseQty(item._id)
                        }
                        className="w-9 h-9 border rounded-full"
                      >
                        +
                      </button>

                    </div>

                  </div>

                </div>

                <button
                  onClick={() =>
                    removeFromCart(item._id)
                  }
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Remove
                </button>

              </div>

            ))}

          </div>

          {/* summary */}
          <div className="border rounded-2xl p-6 h-fit sticky top-32 bg-white">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4">

              <span>
                Items
              </span>

              <span>
                {cart.length}
              </span>

            </div>

            <div className="flex justify-between text-xl font-semibold mb-6">

              <span>
                Total
              </span>

              <span>
                ₹{total}
              </span>

            </div>

            {/* payment */}
            <h3 className="font-semibold mb-3">
              Payment Method
            </h3>

            <select
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
              className="w-full border p-3 rounded-xl mb-5 outline-none"
            >

              <option value="COD">
                Cash On Delivery
              </option>

              <option value="UPI">
                UPI
              </option>

              <option value="CARD">
                Card
              </option>

            </select>

            {paymentMethod === "UPI" && (

              <input
                type="text"
                placeholder="Enter UPI ID"
                value={upi}
                onChange={(e) =>
                  setUpi(e.target.value)
                }
                className="w-full border p-3 rounded-xl mb-5"
              />

            )}

            {paymentMethod === "CARD" && (

              <div className="grid gap-3 mb-5">

                <input
                  type="text"
                  placeholder="Card Number"
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(e.target.value)
                  }
                  className="border p-3 rounded-xl"
                />

                <input
                  type="text"
                  placeholder="Card Holder Name"
                  value={cardName}
                  onChange={(e) =>
                    setCardName(e.target.value)
                  }
                  className="border p-3 rounded-xl"
                />

                <div className="grid grid-cols-2 gap-3">

                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) =>
                      setExpiry(e.target.value)
                    }
                    className="border p-3 rounded-xl"
                  />

                  <input
                    type="password"
                    placeholder="CVV"
                    value={cvv}
                    onChange={(e) =>
                      setCvv(e.target.value)
                    }
                    className="border p-3 rounded-xl"
                  />

                </div>

              </div>

            )}

            <button
              onClick={handleOrder}
              className="w-full bg-black text-white py-3 rounded-xl hover:opacity-90 transition"
            >
              Place Order
            </button>

          </div>

        </div>

      )}

    </div>

  );

}