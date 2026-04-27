function ProductFilter({ setCategory }) {

  const categories = [
    "All",
    "Electronics",
    "Clothing",
    "Shoes",
    "Accessories"
  ]

  return (

    <div className="flex gap-3 mb-6 flex-wrap">

      {categories.map((cat) => (

        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className="px-4 py-2 border rounded hover:bg-black hover:text-white"
        >
          {cat}
        </button>

      ))}

    </div>
  )
}

export default ProductFilter