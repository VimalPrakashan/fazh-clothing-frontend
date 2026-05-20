export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 duration-300">
      <img
        src={product.images[0]}
        className="h-72 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">{product.name}</h2>

        <p className="text-orange-500 font-bold mt-2">
          ₹ {product.price}
        </p>

        <button className="mt-4 bg-black text-white px-4 py-2 rounded">
          Add to Cart
        </button>
      </div>
    </div>
  )
}