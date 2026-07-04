import { useCartStore } from "@/store/cartstore";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function ProductCard({
  id,
  title,
  price,
  image,
}: {
  id: number;
  title: string;
  price: number;
  image: string;
}) {
  const addItem = useCartStore((state) => state.addItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const items = useCartStore((state) => state.items);
  const cartItem = items.find((i) => i.id === id);
  const inCart = !!cartItem;
  const router = useRouter();
  return (
    <div
      className="p-4 flex flex-col gap-3 rounded-lg h-full cursor-pointer bg-gray-50"
      onClick={() => router.push(`/product/${id}`)}
    >
      <div className="relative w-full h-[200px]">
        <Image src={image} alt={title} fill className="object-contain" />
      </div>
      <div className="flex flex-col gap-2 flex-1 justify-between">
        <h2 className="text-sm font-medium line-clamp-2 min-h-[2.5rem]">{title}</h2>
        <p className="text-md font-bold mt-auto">${price}</p>
        {inCart ? (
          <div className="flex items-center justify-between gap-2 px-4 py-2 rounded-[8px] bg-green-600 text-white text-sm w-full">
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (cartItem.quantity <= 1) {
                  removeItem(id);
                } else {
                  updateQuantity(id, cartItem.quantity - 1);
                }
              }}
            >
              <Minus size={16} />
            </button>
            <span>{cartItem.quantity} Added</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                addItem({ id, title, price, image });
              }}
            >
              <Plus size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              addItem({ id, title, price, image });
            }}
            className="px-4 py-2 rounded-[8px] text-white text-sm w-full bg-[#0759A8]"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}
