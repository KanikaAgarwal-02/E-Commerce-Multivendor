import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import ProductGrid from "../components/product/ProductGrid";

const Products = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const searchQuery = searchParams.get("search") || "";
  const [selectedCategory, setSelectedCategory] = useState(category || "");
  const [sort, setSort] = useState("");
  const [price, setPrice] = useState("");
  const [search, setSearch] = useState("");

  return (
    <div className="bg-gray-50 min-h-screen">

      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mb-3">
          Home / Products {category && `/ ${category}`}
        </p>

        {/* Title */}
        <h2 className="text-3xl font-bold mb-6 capitalize">
          {category ? `${category} Products` : "All Products"}
        </h2>

        <div className="flex gap-6">

          {/* Sidebar */}
          <div className="w-72">

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 sticky top-24">

              <h3 className="font-semibold text-lg mb-5">
                Filters
              </h3>

              {/* Categories */}
              <div className="mb-5">
                <label className="text-sm text-gray-600 block mb-2">
                  Categories
                </label>

                <select
                  className="w-full border border-gray-200 p-2.5 rounded-lg"
                  value={category || ""}
                  onChange={(e) => {
                    window.location.href = `/products?category=${e.target.value}`
                  }}
                >
                  <option value="">All Categories</option>
                  <option value="electronics">Electronics</option>
                  <option value="fashion">Fashion</option>
                  <option value="home">Home</option>
                  <option value="beauty">Beauty</option>
                </select>
              </div>
              {/* Price */}
              <div>
                <label className="text-sm text-gray-600 block mb-2">
                  Price Range
                </label>

                <select
                  className="w-full border border-gray-200 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                >
                  <option value="">All Price</option>
                  <option value="low">Below ₹1000</option>
                  <option value="mid">₹1000 - ₹10000</option>
                  <option value="high">Above ₹10000</option>
                </select>
              </div>

            </div>
          </div>

          {/* Products */}
          <div className="flex-1">


             {/* Top bar
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex justify-between items-center">

              <p className="text-sm text-gray-600">
                Showing results for
                <span className="font-semibold text-black ml-1 capitalize">
                  {category || "All Products"}
                </span>
              </p>

              <p className="text-sm text-gray-400">
                Filter & explore products
              </p>

            </div> */}

            {/* Top bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex justify-between items-center">

              <p className="text-sm text-gray-600">
                Showing results for
                <span className="font-semibold text-black ml-1 capitalize">
                  {category || "All Products"}
                </span>
              </p>

              <select
                className="border border-gray-200 p-2 rounded-lg text-sm"
                onChange={(e) => {
                  const params = new URLSearchParams(window.location.search)
                  params.set("sort", e.target.value)
                  window.location.search = params
                }}
              >
                <option value="">Sort</option>
                {/* <option value="latest">Latest</option> */}
                <option value="low">Price Low to High</option>
                <option value="high">Price High to Low</option>
              </select>

            </div>

            <ProductGrid
              category={selectedCategory}
              price={price}
              sort={sort}
            />

          </div>

        </div>

      </div>

    </div>
  );
};

export default Products;