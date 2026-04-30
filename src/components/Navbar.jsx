import { useState, useRef, useEffect } from "react";
import { MenuOutlined, UserOutlined, LogoutOutlined } from "@ant-design/icons";

export default function Navbar({ onMenuClick }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex justify-between items-center gap-3">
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

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="w-9 h-9 bg-green-600 hover:bg-green-500 transition-colors rounded-full flex items-center justify-center text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            aria-label="User menu"
          >
            A
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-44 bg-gray-800 border border-gray-700 rounded-xl shadow-xl z-50 overflow-hidden">
              {/* User info header */}
              <div className="px-4 py-3 border-b border-gray-700">
                <p className="text-sm font-semibold text-white">Ayushi</p>
                <p className="text-xs text-gray-400 truncate">ayushi@example.com</p>
              </div>

             
              <button
                onClick={() => { setDropdownOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-200 hover:bg-gray-700 transition-colors"
              >
                <UserOutlined className="text-green-400" />
                Profile
              </button>

              <button
                onClick={() => { setDropdownOpen(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-200 hover:bg-gray-700 transition-colors"
              >
                <LogoutOutlined className="text-red-400" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
