export default function TodoComp() {
  const tasks = [
    { id: 1, label: "Fix dashboard UI" },
    { id: 2, label: "API Integration" },
    { id: 3, label: "Optimize performance" },
  ];

  return (
    <div className="bg-gray-800 p-4 rounded-xl h-full">
      <h3 className="text-lg font-semibold mb-4 text-white">Tasks List</h3>

      <div className="flex gap-2 mb-4">
        <input
          placeholder="Add task..."
          className="flex-1 min-w-0 px-2 py-1 rounded bg-gray-700 text-white text-sm outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button className="bg-blue-500 hover:bg-blue-600 transition-colors px-3 py-1 rounded text-sm flex-shrink-0">
          Add
        </button>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex flex-wrap items-center justify-between gap-2 bg-gray-700 px-3 py-2 rounded"
          >
            <div className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-500" />
              <span className="text-sm text-white">{task.label}</span>
            </div>
            <div className="flex gap-3 text-xs sm:text-sm">
              <button className="text-yellow-400 hover:underline">Edit</button>
              <button className="text-green-400 hover:underline">Complete</button>
              <button className="text-red-400 hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
