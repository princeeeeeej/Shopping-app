"use client"
import Image from "next/image"
import Navbar from "@/components/Navbar"
import { useCartStore } from "@/store/cartstore"
import { ArrowLeft } from "lucide-react"

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore()
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <div>
      <Navbar />
      <div className="p-6 bg-gray-100 min-h-screen">
        <button onClick={() => history.back()} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 cursor-pointer">
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </button>
        <h1 className="text-2xl font-bold mb-6">Cart</h1>
        {items.length === 0 ? (
          <p className="text-gray-500">Cart empty.</p>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6">

            <div className="flex-1 flex flex-col gap-4">
              {items.map(item => (
                <div key={item.id} className="bg-white rounded-lg p-4 flex gap-4 items-center">
                  <div className="relative w-[80px] h-[80px] shrink-0">
                    <Image src={item.image} alt={item.title} fill className="object-contain" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium line-clamp-2">{item.title}</p>
                    <p className="font-bold mt-1">${item.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="bg-gray-200 px-2 py-1 rounded">-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="bg-gray-200 px-2 py-1 rounded">+</button>
                  </div>
                  <button onClick={() => removeItem(item.id)}
                    className="text-red-500 text-sm ml-2 cursor-pointer">Remove</button>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-lg p-6 h-fit w-full lg:w-[300px]">
              <h2 className="text-lg font-bold mb-4">Order Summary</h2>
              <div className="flex justify-between mb-2">
                <span>Items ({items.reduce((s,i) => s + i.quantity, 0)})</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button className="bg-[#0759A8] text-white w-full py-2 rounded-lg mt-4 cursor-pointer">
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}