"use client";
import { useCartStore } from "@/store/cartstore";
import { Search, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar({
  search,
  onSearch,
}: {
  search?: string;
  onSearch?: (search: string) => void;
}) {
  const items = useCartStore((state) => state.items);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const router = useRouter();
  return (
    <div className="flex justify-between items-center px-4 md:px-10 bg-[#0759A8] text-white min-h-[72px] sticky top-0 z-50">
      <Link href="/">
        <div className="shrink-0 flex items-center transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
          <Image src="/shopping.png" alt="logo" height={40} width={40} />
        </div>
      </Link>
      <div className="flex items-center gap-2 md:gap-5 flex-1 justify-end ml-4">
        <div className="flex items-center gap-1 md:gap-3 border border-white rounded-[8px] py-2 px-2 md:px-4 w-[180px] sm:w-[200px] md:flex-1 md:max-w-md">
          <Search height={20} width={20} className="shrink-0" />
          <input
            type="text"
            placeholder="Search for products..."
            className="text-white bg-transparent outline-none w-full text-sm"
            value={search}
            onChange={(e) => onSearch?.(e.target.value)}
          />
        </div>
        <button
          className="flex items-center gap-2 py-3 md:py-2 px-3 md:px-6 bg-[#002A5A] rounded-[8px] shrink-0 relative cursor-pointer transition-all duration-300 hover:shadow-[0_0_12px_rgba(255,255,255,0.4)] hover:bg-[#003B7A]"
          onClick={() => router.push("/cart")}
        >
          <ShoppingCart height={15} width={15} />
          <span className="text-[14px] hidden sm:inline">Cart</span>
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] rounded-full h-5 w-5 flex items-center justify-center">
            {count}
          </span>
        </button>
      </div>
    </div>
  );
}
