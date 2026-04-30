import { MenuOutlined } from "@ant-design/icons";

export default function Navbar({ onMenuClick }) {
  return (
    <div className="flex justify-between items-center gap-3">
      {/* Hamburger — visible only on mobile */}
      <button
        className="md:hidden text-white text-xl p-1"
        onClick={onMenuClick}
        aria-label="Open sidebar"
      >
        <MenuOutlined />
      </button>

      <h1 className="text-xl sm:text-2xl font-semibold flex-1">Dashboard</h1>

      <div className="flex items-center gap-3">
        <input
          className="bg-gray-800 px-3 py-1 rounded text-sm w-32 sm:w-48 focus:outline-none focus:ring-1 focus:ring-green-500"
          placeholder="Search..."
        />
        <div className="w-8 h-8 bg-gray-700 rounded-full flex-shrink-0" />
      </div>
    </div>
  );
}
