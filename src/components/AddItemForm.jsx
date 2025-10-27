import { useState } from "react";

export default function AddItemForm({ onAddItem }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || quantity <= 0 || price <= 0) {
      alert("please enter a valid item :)");
      return;
    }
    onAddItem(name, Number(quantity), Number(price));
    setName("");
    setQuantity(1);
    setPrice(0);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm space-y-4"
    >
      <h3 className="text-lg font-medium">Add Item</h3>
      <input
        type="text"
        placeholder="Item Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
      />
      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        min={1}
        onChange={(e) => setQuantity(e.target.value)}
        className="w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
      />
      <input
        type="number"
        step={0.1}
        placeholder="Price (TND)"
        value={price}
        min={0}
        onChange={(e) => setPrice(e.target.value)}
        className="w-full rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Add to Cart
      </button>
    </form>
  );
}
