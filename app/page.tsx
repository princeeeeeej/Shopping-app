"use client";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductsGrid from "@/components/ProductsGrid";
import Sidebar from "@/components/Sidebar";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DataItem } from "@/store/types";

export default function Home() {
  return (
    <Suspense>
      <HomeContent />
    </Suspense>
  );
}

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [data, setData] = useState<DataItem[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get("category") || "all";
  const maxPrice = Number(searchParams.get("price")) || 1000;
  const search = searchParams.get("search") || "";

  const [searchInput, setSearchInput] = useState(search);
  const searchTimer = useRef<NodeJS.Timeout | null>(null);

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.push(`?${params.toString()}`);
  };

  const handleSearch = (val: string) => {
    setSearchInput(val);
    if (searchTimer.current) clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      updateFilter("search", val);
    }, 300);
  };

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(
    () =>
      data
        .filter((p) => category === "all" || p.category === category)
        .filter((p) => p.price <= maxPrice)
        .filter((p) => p.title.toLowerCase().includes(search.toLowerCase())),
    [data, category, maxPrice, search],
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar search={searchInput} onSearch={handleSearch} />

      <div className="md:hidden px-4 md:px-10 pt-4 bg-gray-100">
        <button
          className="bg-[#0759A8] text-white px-4 py-2 rounded-lg"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? "Hide Filters" : "Show Filters"}
        </button>
      </div>

      <div className="relative flex flex-col md:flex-row gap-6 px-4 md:px-10 py-6 bg-gray-100 flex-1">
        <div
          className={`
          md:relative md:top-[96px] md:left-0
          ${sidebarOpen ? "block" : "hidden"} md:block
          md:sticky h-fit
        `}
        >
          <Sidebar
            selectedCategory={category}
            onCategoryChange={(cat) => {
              updateFilter("category", cat);
              setSidebarOpen(false);
            }}
            maxPrice={maxPrice}
            onPriceChange={(price) => updateFilter("price", String(price))}
          />
        </div>

        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-4">Product Listing</h1>
          <ProductsGrid products={filtered} loading={loading} />
        </div>
      </div>
      <Footer />
    </div>
  );
}
