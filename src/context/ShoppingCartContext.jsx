import { createContext, useContext, useState } from "react";

const ShoppingCartContext = createContext();

export default function ShoppingCartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addItem = (name, quantity, price) => {
    const existingItem = cart.find((item) => item.name === name);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      setCart([...cart, { name, quantity, price }]);
    }
  };

  const removeItem = (name) => {
    setCart(cart.filter((item) => item.name !== name));
  };

  const clearCart = () => {
    setCart([]);
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  return (
    <ShoppingCartContext.Provider
      value={{
        cart,
        total,
        addItem,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </ShoppingCartContext.Provider>
  );
}

export function useShoppingCart() {
  const context = useContext(ShoppingCartContext);
  if (context === undefined) {
    throw new Error(
      "useShoppingCart must be used within  a ShoppingCartProvider"
    );
  }
  return context;
}
