"use client";
import Navbar from "@/components/Navbar";
import ProductsGrid from "@/components/ProductsGrid";
import Sidebar from "@/components/Sidebar";
import { useState, useEffect } from "react";

interface DataItem {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

export default function Home() {
  const [data, setData] = useState<DataItem[]>([]);
  const [category, setCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartCounter, setCartCounter] = useState<number>(0);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((r) => r.json())
      .then(setData);
  }, []);

  const filtered = data
    .filter((p) => category === "all" || p.category === category)
    .filter((p) => p.price <= maxPrice)
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <Navbar search={search} onSearch={setSearch} cart={cartCounter}/>

      <div className="md:hidden px-6 pt-4 bg-gray-100">
        <button
          className="bg-[#0759A8] text-white px-4 py-2 rounded-lg"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? "Hide Filters" : "Show Filters"}
        </button>
      </div>

      <div className="relative flex gap-6 p-6 bg-gray-100 min-h-screen">
        <div
          className={`
            absolute z-40 top-0 left-6
            md:relative md:top-[96px] md:left-0
            ${sidebarOpen ? "block" : "hidden"} md:block
            sticky md:sticky md:top-[96px] h-fit
          `}
        >
          <Sidebar
            selectedCategory={category}
            onCategoryChange={(cat) => {
              setCategory(cat);
              setSidebarOpen(false);
            }}
            maxPrice={maxPrice}
            onPriceChange={setMaxPrice}
          />
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-4">Product Listing</h1>
          <ProductsGrid products={filtered}  setCartCounter={setCartCounter}/>
        </div>
      </div>
    </div>
  );
}
