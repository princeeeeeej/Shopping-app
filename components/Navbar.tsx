"use client";
import { Search, ShoppingCart } from "lucide-react";
import Image from "next/image";

export default function Navbar({
  search,
  onSearch,
  cart,
}: {
  search: string;
  onSearch: (search: string) => void;
  cart: number;
}) {
  return (
    <div className="flex justify-between items-center px-4 md:px-8 bg-[#0759A8] text-white min-h-[72px] sticky top-0 z-50">
      <div className="shrink-0 flex items-center">
        <Image src="/shopping.png" alt="logo" height={40} width={40} />
      </div>
      <div className="flex items-center gap-2 md:gap-5 flex-1 justify-end ml-4">
        <div className="flex items-center gap-1 md:gap-3 border border-white rounded-[8px] py-2 px-2 md:px-4 w-[180px] sm:w-[200px] md:flex-1 md:max-w-md">
          <Search height={20} width={20} className="shrink-0" />
          <input
            type="text"
            placeholder="Search for products..."
            className="text-white bg-transparent outline-none w-full text-sm"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 py-3 md:py-2 px-3 md:px-6 bg-[#002A5A] rounded-[8px] shrink-0 relative">
          <ShoppingCart height={15} width={15} />
          <span className="text-[14px] hidden sm:inline">Cart</span>
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full h-5 w-5 flex items-center justify-center">
            {cart}
          </span>
        </button>
      </div>
    </div>
  );
}
