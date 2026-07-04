import Image from "next/image";

export default function ProductCard({
  id,
  title,
  price,
  image,
  setCartCounter
}: {
  id: number;
  title: string;
  price: number;
  image: string;
  setCartCounter: React.Dispatch<React.SetStateAction<number>>
}) {
  return (
    <div className="p-4 flex flex-col gap-3 rounded-lg h-full">
      <div className="relative w-full h-[200px]">
        <Image src={image} alt={title} fill className="object-contain" />
      </div>
      <div className="flex flex-col gap-2 flex-1">
        <h2 className="text-sm font-medium line-clamp-2 flex-1">{title}</h2>
        <p className="text-md font-bold">${price}</p>
        <button className="bg-[#0759A8] px-4 py-2 rounded-[8px] text-white text-sm w-full" onClick={() => setCartCounter(prev => prev + 1)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
