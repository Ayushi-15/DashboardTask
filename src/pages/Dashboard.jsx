import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import ChartComp from "../components/ChartComp";
import TableComp from "../components/TableComp";
import TodoComp from "../components/TodoComp";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex bg-gray-900 text-white min-h-screen">

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      
      <div className="flex-1 flex flex-col min-w-0 p-4 sm:p-6">


        <Navbar onMenuClick={() => setSidebarOpen(true)} />

       
        <div className="mt-4 w-full">
          <ChartComp />
        </div>

     
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <Card title="Storage" value="150GB" />
          <Card title="Followers" value="+45K" />
          <Card title="Users" value="150,000" />
          <Card title="Errors" value="23" />
        </div>

      
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
          <TableComp />
          <TodoComp />
        </div>

    
        <footer className="mt-6 bg-gray-800 text-center py-3 rounded">
          <p className="text-sm text-gray-400">
            © 2026 Dashboard App • Built with React &amp; Ant Design
          </p>
        </footer>
      </div>
    </div>
  );
}
