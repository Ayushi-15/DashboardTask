import React from "react";
import { Table, Tag } from "antd";

const columns = [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Age", dataIndex: "age", key: "age", responsive: ["sm"] },
  { title: "Address", dataIndex: "address", key: "address", responsive: ["md"] },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status) => (
      <Tag color={status === "Active" ? "green" : "red"}>{status}</Tag>
    ),
  },
];

const data = [
  { key: "1", name: "John Doe",    age: 28, address: "New York", status: "Active"   },
  { key: "2", name: "Jane Smith",  age: 32, address: "London",   status: "Inactive" },
  { key: "3", name: "Sam Johnson", age: 24, address: "Sydney",   status: "Active"   },
  { key: "4", name: "Chris Lee",   age: 36, address: "Toronto",  status: "Inactive" },
  { key: "5", name: "Chris Lee",   age: 36, address: "Toronto",  status: "Inactive" },
  { key: "6", name: "Jane Smith",  age: 32, address: "London",   status: "Inactive" },
  { key: "7", name: "Jane Smith",  age: 32, address: "London",   status: "Inactive" },
];

export default function TableComp() {
  return (
    <div className="bg-gray-800 p-4 rounded-xl overflow-x-auto">
      <h2 className="text-white font-semibold text-lg mb-3">Management Table</h2>
      <Table
        columns={columns}
        dataSource={data}
        pagination={{ pageSize: 5, size: "small" }}
        scroll={{ x: "max-content" }}
        size="small"
      />
    </div>
  );
}
