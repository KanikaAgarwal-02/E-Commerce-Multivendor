import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import axiosInstance from "../../services/axiosInstance";
import { useSearchParams } from "react-router-dom";

const ProductGrid = ({ category, search, price, isHome }) => {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetchProducts();
  }, [category, search, price, searchParams]);

  const fetchProducts = async () => {
    const { data } = await axiosInstance.get("/products");

    let filtered = data.products || data;

    // category filter
    if (category) {
      filtered = filtered.filter(
        (p) => p.category?.name === category
      );
    }

    // search
    if (search) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // price
   if (price === "low") {
  filtered = filtered.filter((p) => p.price < 1000);
}

if (price === "mid") {
  filtered = filtered.filter(
    (p) => p.price >= 1000 && p.price <= 10000
  );
}

if (price === "high") {
  filtered = filtered.filter((p) => p.price > 10000);
}

    // sort
    const sort = searchParams.get("sort");

    if (sort === "low") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      filtered.sort((a, b) => b.price - a.price);
    }

    if (sort === "latest") {
      filtered.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    }

    // ✅ Default state me random products (Products page ke liye)
    if (!isHome && !category && !search && !price && !sort) {
      filtered = filtered.sort(() => Math.random() - 0.5);
    }

    // ✅ Home page ke liye random 6 products
    if (isHome) {
      filtered = filtered
        .sort(() => Math.random() - 0.5)
        .slice(0, 6);
    }

    setProducts(filtered);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;