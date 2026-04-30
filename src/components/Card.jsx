export default function Card({ title, value }) {
  return (
    <div className="bg-gray-800 p-4 rounded-xl shadow hover:shadow-lg transition-shadow">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className="text-xl font-bold mt-1 text-white">{value}</h2>
    </div>
  );
}
