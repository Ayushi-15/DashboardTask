import { Menu } from "antd";
import {
  HomeOutlined,
  BarChartOutlined,
  FolderOutlined,
  SettingOutlined,
  CloseOutlined,
} from "@ant-design/icons";

export default function Sidebar({ isOpen, onClose }) {
  const items = [
    { key: "1", icon: <HomeOutlined />, label: "Home" },
    {
      key: "2",
      icon: <BarChartOutlined />,
      label: "Analytics",
      children: [
        { key: "2-1", label: "Overview" },
        { key: "2-2", label: "Reports" },
        { key: "2-3", label: "Real-time" },
      ],
    },
    { key: "3", icon: <FolderOutlined />, label: "Files" },
    { key: "4", icon: <SettingOutlined />, label: "Settings" },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`
          fixed top-0 left-0 z-30 h-full w-52 bg-green-600 py-6
          transform transition-transform duration-300 ease-in-out
          md:static md:translate-x-0 md:z-auto md:min-h-screen
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <button
          className="absolute top-3 right-3 text-white md:hidden"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <CloseOutlined />
        </button>

        <div className="flex justify-center mb-6">
          <div className="bg-white text-black rounded-full w-10 h-10 flex items-center justify-center text-xs font-semibold">
            A
          </div>
        </div>

        <Menu
          mode="inline"
          items={items}
          theme="dark"
          defaultOpenKeys={["2"]}
          className="border-none !bg-green-600"
        />
      </aside>
    </>
  );
}
