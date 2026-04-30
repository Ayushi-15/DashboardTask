import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "Jan", value: 100 },
  { name: "Feb", value: 70 },
  { name: "Mar", value: 90 },
  { name: "Apr", value: 70 },
  { name: "May", value: 85 },
  { name: "Jun", value: 60 },
  { name: "Jul", value: 75 },
  { name: "Aug", value: 60 },
  { name: "Sep", value: 90 },
  { name: "Oct", value: 80 },
  { name: "Nov", value: 110 },
  { name: "Dec", value: 100 },
];

export default function ChartComp() {
  return (
    <div className="bg-gray-800 p-4 rounded-xl w-full">
      <h2 className="mb-4 text-white font-semibold text-lg">Performance</h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="name" stroke="#9ca3af" tick={{ fontSize: 12 }} />
          <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} width={35} />
          <Tooltip
            contentStyle={{ backgroundColor: "#1f2937", border: "none", borderRadius: "8px" }}
            labelStyle={{ color: "#f9fafb" }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#00ffcc"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
