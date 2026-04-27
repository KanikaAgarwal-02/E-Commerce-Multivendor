import { useEffect, useState } from "react"
import axios from "../services/axiosInstance"
import ProductCard from "../components/product/ProductCard"

function Wishlist() {

    const [products, setProducts] = useState([])

    useEffect(() => {
        fetchWishlist()
    }, [])

    const fetchWishlist = async () => {
        try {
            const { data } = await axios.get("/wishlist")
            setProducts(data.products || [])
        } catch (error) {
            console.error("Wishlist error", error)
        }
    }

    if (!products.length) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-xl font-semibold text-gray-700">
                        Your Wishlist is Empty
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">
                        Save items you love to your wishlist
                    </p>
                </div>
            </div>
        )
    }

    return (

        <div className="min-h-screen bg-gray-50 py-10 px-4">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">
                            My Wishlist
                        </h2>
                        <p className="text-gray-500 text-sm">
                            {products.length} items saved
                        </p>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid 
                    grid-cols-2 
                    md:grid-cols-3 
                    lg:grid-cols-4 
                    gap-6"
                >
                    {products.map(p => (
                        <ProductCard key={p._id} product={p} />
                    ))}
                </div>

            </div>

        </div>

    )

}

export default Wishlist