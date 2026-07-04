"use client";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import ProductSkeleton from "./ProductsSkeleton";

interface DataItem {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

export default function ProductsGrid({
  products,
  loading,
}: {
  products: DataItem[];
  loading: boolean;
}) {
  return (
      <div className="mt-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 items-stretch">
          {loading
            ? Array(6)
                .fill(0)
                .map((_, i) => <ProductSkeleton key={i} />)
            : products.map((p) => <ProductCard key={p.id} {...p} />)}
        </div>
        {products.length === 0 && !loading && (
          <div className="col-span-3 text-center py-20 text-gray-400">
            No products found.
          </div>
        )}
      </div>
  );
}
