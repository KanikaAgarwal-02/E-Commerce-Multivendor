import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts, updateProduct, deleteProduct } from "../../features/product/productSlice"
import images from "../../assets/ProductsImages"
import axios from "../../services/axiosInstance"

const categories = [
  { id: "69d1049542ab5cb72b4750e2", name: "electronics" },
  { id: "69d1049f42ab5cb72b4750e4", name: "fashion" },
  { id: "69d104aa42ab5cb72b4750e6", name: "home" },
  { id: "69d104b642ab5cb72b4750e8", name: "beauty" }
]

function AdminProducts() {

  const dispatch = useDispatch()
  const products = useSelector(state => state?.products?.items || [])

  const [editModal, setEditModal] = useState(null)
  const [deleteModal, setDeleteModal] = useState(null)

  const [showAddModal, setShowAddModal] = useState(false)

  const [addForm, setAddForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    image: ""
  })

  const [formData, setFormData] = useState({
    price: "",
    stock: ""
  })

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  // const getRandomDate = () => {
  //   const start = new Date(2026, 3, 1)   // April = 3 (0-based)
  //   const end = new Date(2026, 3, 24)

  //   const randomTime =
  //     start.getTime() + Math.random() * (end.getTime() - start.getTime())

  //   return new Date(randomTime)
  // }
  // const displayDate = p.createdAt || getRandomDate()

  const handleAddProduct = async () => {
    try {
      await axios.post("/products", {
        ...addForm,
        price: Number(addForm.price),
        stock: Number(addForm.stock)
      })

      setShowAddModal(false)
      setAddForm({
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        image: ""
      })

      dispatch(fetchProducts())

    } catch (error) {
      console.log(error)
    }
  }

  return (

    <div className="p-8 min-h-screen bg-linear-to-br from-gray-50 via-white to-indigo-50">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-3xl font-semibold text-gray-800">
            Products
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Manage your store products
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl shadow-md transition"
        >
          + Add Product
        </button>
      </div>

      {/* TABLE WRAPPER */}
      <div className="relative">

        {/* blur only when modal open */}
        {(editModal || deleteModal) && (
          <div className="absolute inset-0 z-40 backdrop-blur-sm bg-white/40 rounded-2xl"></div>
        )}

        {/* TABLE CARD */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden relative z-10">

          <table className="w-full">

            {/* HEADER */}
            <thead className="
  bg-linear-to-r from-indigo-50 via-white to-purple-50
  border-b border-gray-200
">
              <tr className="text-left text-sm font-semibold text-gray-700 tracking-wide">

                <th className="p-5">Product</th>
                <th className="p-5">Price</th>
                <th className="p-5">Stock</th>
                <th className="p-5">Category</th>
                <th className="p-5">Created</th>
                <th className="p-5 text-right">Actions</th>

              </tr>
            </thead>

            {/* BODY */}
            <tbody className="text-[15px] text-gray-700">

              {products?.map(p => (

                <tr
                  key={p._id}
                  className="
    border-b last:border-none 
    hover:bg-indigo-50/40 
    transition-all duration-200
    hover:scale-[1.002]
  "
                >

                  {/* PRODUCT */}
                  <td className="p-5">
                    <div className="flex items-center gap-4">

                      <div className="
  w-11 h-11 rounded-xl 
  bg-linear-to-br from-indigo-50 to-purple-50
  flex items-center justify-center
  shadow-sm
">
                        <img
                          src={images[p.image]}
                          alt={p.name}
                          className="w-8 h-8 object-contain"
                        />
                      </div>

                      <div>
                        <p className="font-medium text-gray-800">
                          {p.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          #{p._id?.slice(-6)}
                        </p>
                      </div>

                    </div>
                  </td>

                  {/* PRICE */}
                  <td className="p-5 font-semibold text-indigo-600">
                    ₹{p.price}
                  </td>

                  {/* STOCK */}
                  <td className="p-5">
                    {p.stock > 0 ? (
                      <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-medium">
                        In Stock ({p.stock})
                      </span>
                    ) : (
                      <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-medium">
                        Out of Stock
                      </span>
                    )}
                  </td>

                  {/* CATEGORY */}
                  <td className="p-5 text-gray-600">
                    {p.category?.name || "N/A"}
                  </td>

                  {/* CREATED */}
                  <td className="p-5 text-gray-500 text-sm">
                    {new Date(
                      p.createdAt || p.updatedAt || p._id
                    ).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric"
                    })}

                    {/* {new Date(displayDate).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric"
                    })} */}
                  </td>

                  {/* ACTIONS */}
                  <td className="p-5 text-right space-x-2">

                    <button
                      onClick={() => {
                        setEditModal(p)
                        setFormData({
                          price: p.price,
                          stock: p.stock
                        })
                      }}
                      className="
  bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg 
  hover:bg-indigo-100 
  active:scale-95
  transition-all duration-150
"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => setDeleteModal(p)}
                      className="
  bg-red-50 text-red-600 px-3 py-1.5 rounded-lg 
  hover:bg-red-100 
  active:scale-95
  transition-all duration-150
"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      </div>


      {/* ================= EDIT MODAL ================= */}
      {editModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setEditModal(null)}
          />

          <div className="
      relative z-10 w`-[380px]
      bg-white/70 backdrop-blur-2xl
      rounded-3xl p-7
      shadow-[0_20px_70px_rgba(0,0,0,0.15)]
      border border-white/40
      animate-[fadeIn_.25s_ease]
    ">

            <h3 className="text-xl font-semibold text-gray-800 mb-1">
              Edit Product
            </h3>

            <p className="text-sm text-gray-500 mb-5">
              {editModal.name}
            </p>

            {/* PRICE FIELD */}
            <div className="mb-4">
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Product Price (₹)
              </label>

              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="
            w-full border border-gray-200 p-2.5 rounded-xl
            focus:ring-2 focus:ring-indigo-400 
            focus:border-transparent
            outline-none transition-all
          "
                placeholder="Enter product price"
              />

              <p className="text-xs text-gray-400 mt-1">
                Set the selling price of the product
              </p>
            </div>

            {/* STOCK FIELD */}
            <div className="mb-5">
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Available Stock
              </label>

              <input
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className="
            w-full border border-gray-200 p-2.5 rounded-xl
            focus:ring-2 focus:ring-indigo-400 
            focus:border-transparent
            outline-none transition-all
          "
                placeholder="Enter available quantity"
              />

              <p className="text-xs text-gray-400 mt-1">
                Number of items available in inventory
              </p>
            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditModal(null)}
                className="
            px-4 py-2 rounded-xl 
            bg-gray-100 hover:bg-gray-200 
            active:scale-95 transition
          "
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  dispatch(updateProduct({
                    id: editModal._id,
                    data: {
                      price: Number(formData.price),
                      stock: Number(formData.stock)
                    }
                  }))
                  setEditModal(null)
                }}
                className="
            px-5 py-2 rounded-xl 
            bg-linear-to-r from-indigo-600 to-purple-600 
            text-white 
            hover:from-indigo-700 hover:to-purple-700
            shadow-md hover:shadow-lg
            active:scale-95
            transition-all
          "
              >
                Update
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ================= DELETE MODAL ================= */}
      {deleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setDeleteModal(null)}
          />

          <div className="
  relative z-10 w`-[420px]
  bg-white/75 backdrop-blur-2xl
  rounded-3xl p-8
  shadow-[0_25px_80px_rgba(0,0,0,0.18)]
  border border-white/40
  animate-[fadeIn_.25s_ease]
">

            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <span className="text-red-600 font-bold">!</span>
              </div>

              <h3 className="text-xl font-semibold text-gray-800">
                Delete Product
              </h3>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-gray-800">
                {deleteModal.name}
              </span>?
              <br />
              This action cannot be undone and will permanently remove the product.
            </p>

            <div className="flex justify-end gap-3">

              <button
                onClick={() => setDeleteModal(null)}
                className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  dispatch(deleteProduct(deleteModal._id))
                  setDeleteModal(null)
                }}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 shadow-md"
              >
                Delete
              </button>

            </div>

          </div>
        </div>
      )}

      {/* ================= ADD PRODUCT MODAL ================= */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">

          {/* overlay */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          />

          {/* modal */}
          <div className="
  relative z-10 w`-[460px]
  bg-white/70 backdrop-blur-2xl
  rounded-3xl p-8
  shadow-[0_25px_80px_rgba(0,0,0,0.15)]
  border border-white/40
  animate-[fadeIn_.3s_ease]
">

            {/* HEADER */}
            <div className="absolute top-0 left-0 w-full h-1 
  bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-t-3xl"
            />
            <div className="mb-5">
              <h3 className="text-xl font-semibold text-gray-800 mb-1">
                Add New Product
              </h3>
              <p className="text-sm text-gray-500 mb-5">
                Create a new product listing
              </p>
            </div>

            {/* FORM */}
            <div className="space-y-3">

              <input
                placeholder="Product Name"
                className="
  w-full border border-gray-200 p-2.5 rounded-xl 
  focus:ring-2 focus:ring-indigo-400 
  outline-none transition-all
"
                onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
              />

              <textarea
                placeholder="Description"
                className="w-full border border-gray-200 p-2.5 rounded-xl 
          focus:ring-2 focus:ring-indigo-400 outline-none transition"
                onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  placeholder="Price"
                  className="
  w-full border border-gray-200 p-2.5 rounded-xl 
  focus:ring-2 focus:ring-indigo-400 
  outline-none transition-all
"
                  onChange={(e) => setAddForm({ ...addForm, price: e.target.value })}
                />

                <input
                  type="number"
                  placeholder="Stock"
                  className="
  w-full border border-gray-200 p-2.5 rounded-xl 
  focus:ring-2 focus:ring-indigo-400 
  outline-none transition-all
"
                  onChange={(e) => setAddForm({ ...addForm, stock: e.target.value })}
                />
              </div>

              <select
                className="w-full border border-gray-200 p-2.5 rounded-xl 
          focus:ring-2 focus:ring-indigo-400 outline-none transition"
                onChange={(e) => setAddForm({ ...addForm, category: e.target.value })}
              >
                <option>Select Category</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <select
                className="w-full border border-gray-200 p-2.5 rounded-xl 
          focus:ring-2 focus:ring-indigo-400 outline-none transition"
                onChange={(e) => setAddForm({ ...addForm, image: e.target.value })}
              >
                <option>Select Image</option>
                {Object.keys(images).map(key => (
                  <option key={key} value={key}>
                    {key}
                  </option>
                ))}
              </select>

            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={() => setShowAddModal(false)}
                className="
            px-4 py-2 rounded-xl 
            bg-gray-100 text-gray-700
            hover:bg-gray-200 transition
          "
              >
                Cancel
              </button>

              <button
                onClick={handleAddProduct}
                className="
    px-6 py-2.5 rounded-xl 
    bg-linear-to-r from-indigo-600 to-purple-600 
    text-white font-medium
    hover:from-indigo-700 hover:to-purple-700
    shadow-md hover:shadow-xl
    active:scale-95
    transition-all duration-200
  "
              >
                Add Product
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  )
}

export default AdminProducts


