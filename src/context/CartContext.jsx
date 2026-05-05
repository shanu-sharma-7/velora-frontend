import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cart, setCart] = useState(() => {

    const data = localStorage.getItem("cart");

    if (data) {
      return JSON.parse(data);
    }

    return [];

  });

  useEffect(() => {

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

  }, [cart]);

  function addToCart(product) {

    const productExist = cart.find((item) => {
      return item._id === product._id;
    });

    if (productExist) {

      const updatedCart = cart.map((item) => {

        if (item._id === product._id) {

          return {
            ...item,
            qty: item.qty + 1,
          };

        }

        return item;

      });

      setCart(updatedCart);

    } else {

      setCart([
        ...cart,
        {
          ...product,
          qty: 1,
        },
      ]);

    }

  }

  function removeFromCart(id) {

    const updatedCart = cart.filter((item) => {
      return item._id !== id;
    });

    setCart(updatedCart);

  }

  return (

    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
      }}
    >

      {children}

    </CartContext.Provider>

  );

}

export function useCart() {
  return useContext(CartContext);
}