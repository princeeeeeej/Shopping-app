"use client";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

interface DataItem {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

export default function ProductsGrid({products, setCartCounter}:{products: DataItem[], setCartCounter: React.Dispatch<React.SetStateAction<number>>}) {
  return (
    <div className="">
      <div className="mt-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 items-stretch">
          {products.map((item) => (
            <ProductCard
              key={item.id}
              id={item.id}
              title={item.title}
              image={item.image}
              price={item.price}
              setCartCounter={setCartCounter}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
