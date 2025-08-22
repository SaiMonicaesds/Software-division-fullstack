export default function ProductList({ products }) {
  if (!products.length) return <p className="mt-4">No products found.</p>;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
      {products.map((p) => (
        <div key={p.id} className="border p-3 rounded shadow-sm">
          <img src={p.image} alt={p.name} className="w-full h-40 object-cover mb-2" />
          <h3 className="font-bold">{p.name}</h3>
          <p className="text-sm">{p.description}</p>
          <p className="text-blue-600 font-semibold">${p.price}</p>
          <span className="text-xs text-gray-500">{p.Category?.name}</span>
        </div>
      ))}
    </div>
  );
}
