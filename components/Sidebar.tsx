"use client"

type SidebarProps = {
  selectedCategory: string
  onCategoryChange: (cat: string) => void
  maxPrice: number
  onPriceChange: (price: number) => void
}

export default function Sidebar({ selectedCategory, onCategoryChange, maxPrice, onPriceChange }: SidebarProps) {
  const categories = ["all", "electronics", "jewelery", "men's clothing", "women's clothing"]

  return (
    <div className="bg-[#0759A8] text-white p-4 rounded-lg w-[260px] shrink-0">
      <h2 className="text-xl font-bold mb-4">Filters</h2>

      <div className="mb-6">
        <h3 className="font-semibold mb-2">Category</h3>
        {categories.map((cat) => (
          <label key={cat} className="flex items-center gap-2 mb-2 cursor-pointer capitalize">
            <input
              type="radio"
              name="category"
              value={cat}
              checked={selectedCategory === cat}
              onChange={() => onCategoryChange(cat)}
            />
            {cat === "all" ? "All" : cat}
          </label>
        ))}
      </div>

      <div>
        <h3 className="font-semibold mb-2">Price</h3>
        <input
          type="range"
          min={0}
          max={1000}
          value={maxPrice}
          onChange={(e) => onPriceChange(Number(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-sm mt-1">
          <span>0</span>
          <span>{maxPrice}</span>
        </div>
      </div>
    </div>
  )
}