export default function ProductSkeleton() {
  return (
    <div className="p-4 flex flex-col gap-3 rounded-lg bg-white animate-pulse">
      <div className="w-full h-[200px] bg-gray-200 rounded" />
      <div className="h-4 bg-gray-200 rounded w-3/4" />
      <div className="h-4 bg-gray-200 rounded w-1/4" />
      <div className="h-8 bg-gray-200 rounded" />
    </div>
  )
}