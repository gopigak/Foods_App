import { useState } from "react";
import { Pizza, Clock, Search } from "lucide-react";
import CartSidebar from "./components/CartSidebar";
import foods from "./data/foods.json";

const App = () => {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  // FILTER
  const filteredFoods = foods.filter((item) => {
    return (
      (category === "All" || item.category === category) &&
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  // ADD TO CART (+ quantity)
  const addToCart = (item) => {
    const existingItem = cart.find((i) => i.id === item.id);

    if (existingItem) {
      const updatedCart = cart.map((i) =>
        i.id === item.id
          ? { ...i, quantity: i.quantity + 1 }
          : i
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">

      {/* MAIN */}
      <main className="flex-1">

        {/* HEADER */}
        <header className="bg-white border-b p-6 flex items-center justify-between">

          <h1 className="text-2xl text-orange-600 flex items-center gap-2 font-bold">
            <Pizza size={20}/> Foodie POS
          </h1>

          <button className="flex items-center gap-2 hover:bg-slate-100 px-3 py-2 rounded-lg">
            <Clock size={16}/> History
          </button>

          {/* SEARCH */}
          <div className="relative">
            <Search className="absolute top-2.5 left-2 w-4 h-4 text-slate-500"/>
            <input
              type="text"
              placeholder="Search food..."
              className="rounded-xl text-sm focus:ring-2 focus:ring-slate-900 w-64 pl-10 pr-4 py-2 bg-slate-100 outline-none"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

        </header>
        
        {/* CATEGORY */}
        <div className="flex gap-2 p-4">
          {["All", "South Indian", "North Indian", "Chinese","Italian", "Snacks","Dessert", "Drinks", "Icecream", "sweet"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className="px-3 py-1 bg-slate-200 rounded-lg hover:bg-orange-400"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FOOD LIST */}
        <div className="grid grid-cols-3 gap-4 p-4">
          {filteredFoods.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow">

              <img
                src={item.image}
                alt={item.name}
                className="w-full h-32 object-cover rounded-lg"
              />

              <h2 className="font-bold mt-2">{item.name}</h2>
              <p className="text-sm text-slate-600">₹{item.price}</p>
               
              <button
                onClick={() => addToCart(item)}
                className="mt-2 bg-orange-500 text-white px-3 py-1 rounded-lg w-full"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

      </main>

      {/* SIDEBAR */}
          <aside className="w-80 shrink-0">
  <CartSidebar cart={cart} setCart={setCart}/>
</aside>
    </div>
  );
};

export default App;