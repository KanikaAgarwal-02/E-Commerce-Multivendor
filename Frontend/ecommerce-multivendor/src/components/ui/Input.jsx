function Input({
  type = "text",
  placeholder,
  value,
  onChange
}) {

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
    />
  )
}

export default Input