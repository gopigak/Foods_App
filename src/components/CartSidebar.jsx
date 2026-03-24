const CartSidebar = ({ cart, setCart }) => {

  // ➕ increase
  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    setCart(updated);
  };

  // ➖ decrease
  const decreaseQty = (id) => {
    const updated = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0); // remove if 0
    setCart(updated);
  };

  // ❌ remove item
  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
  };

  // 💰 total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // 🧾 print bill
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white h-full p-4 border-l">

      <h2 className="text-xl font-bold mb-4">Cart</h2>

      {cart.length === 0 ? (
        <p>No items</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="mb-3 border-b pb-2">

              <div className="flex justify-between items-center">
                <span className="font-medium">{item.name}</span>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-black text"
                >
                  X
                </button>
              </div>

              <div className="flex justify-between items-center mt-1">

                {/* ➕➖ */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="px-2 bg-slate-200 rounded"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="px-2 bg-slate-200 rounded"
                  >
                    +
                  </button>
                </div>

                <span>₹{item.price * item.quantity}</span>

              </div>

            </div>
          ))}

          {/* TOTAL */}
          <h3 className="mt-4 font-bold text-lg">
            Total: ₹{total}
          </h3>

          {/* PRINT */}
          <button
            onClick={handlePrint}
            className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg"
          >
            Print Bill 🧾
          </button>
        </>
      )}
    </div>
  );
};

export default CartSidebar;