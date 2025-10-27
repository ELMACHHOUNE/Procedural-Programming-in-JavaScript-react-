import React from "react";

export default function CartView({ cart, onRemoveItem, onClearCart }) {
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const total = calculateTotal();
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="text-lg font-medium mb-3">Cart Contents</h3>
      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <ul className="divide-y divide-gray-200">
            {cart.map((item) => (
              <li
                key={item.name}
                className="py-3 flex items-center justify-between"
              >
                <span className="text-sm">
                  <span className="font-medium">{item.name}</span>
                  <span className="text-gray-500"> (x{item.quantity}) — </span>
                  <span className="font-semibold">
                    {(item.price * item.quantity).toFixed(2)} TND
                  </span>
                </span>
                <button
                  onClick={() => onRemoveItem(item.name)}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <hr className="my-4" />
          <div className="flex items-center justify-between">
            <strong className="text-base">Total: {total.toFixed(2)} TND</strong>
            <button
              onClick={onClearCart}
              className="inline-flex items-center rounded-md bg-red-600 px-4 py-2 text-white text-sm font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}
