"use client"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Navbar from "@/components/Navbar"
import { useCartStore } from "@/store/cartstore"
import { ArrowLeft } from "lucide-react"
import { Product } from "@/store/types"



export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [quantity, setQuantity] = useState(1)
  const { addItem, items } = useCartStore()
  const inCart = items.some(i => i.id === Number(id))

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(r => r.json())
      .then(d => setProduct(d))
  }, [id])

  if (!product) return <div className="p-6 flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#0759A8]"></div>
  </div>

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="p-6 bg-gray-100 flex-1">
        <button onClick={() => history.back()} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 cursor-pointer">
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </button>
        <div className="bg-white rounded-lg p-6 flex flex-col md:flex-row gap-8">
          <div className="relative w-full md:w-[500px] h-[500px] shrink-0">
            <Image src={product.image} alt={product.title} fill className="object-contain" />
          </div>
          <div className="flex flex-col gap-4 flex-1">
            <h1 className="text-3xl font-bold">{product.title}</h1>
            <p className="text-3xl font-bold text-[#0759A8]">${product.price}</p>
            <p className="text-md text-gray-500 capitalize">{product.category}</p>
            <p className="text-md text-gray-700">{product.description}</p>
            <p className="text-md">⭐ {product.rating.rate} ({product.rating.count} reviews)</p>
            <div className="flex items-center gap-3">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="bg-gray-200 px-3 py-1 rounded">-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}
                className="bg-gray-200 px-3 py-1 rounded">+</button>
            </div>
            <button
              disabled={inCart}
              onClick={() => addItem({ id: product.id, title: product.title, price: product.price, image: product.image }, quantity)}
              className={`px-6 py-2 rounded-lg text-white w-fit
                ${inCart ? "bg-green-600 cursor-not-allowed" : "bg-[#0759A8]"}`}>
              {inCart ? "Added ✓" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}