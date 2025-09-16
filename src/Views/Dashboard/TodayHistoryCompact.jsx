import React from "react";
import { Flame, CheckCircle2 } from "lucide-react";

// Sample periods for today (morning, noon, evening)
const periods = ["Morning", "Afternoon", "Evening"];

// Predefined colors for habits
const habitColors = [
  "#10B981", // green
  "#3B82F6", // blue
  "#F59E0B", // amber
  "#EF4444", // red
  "#8B5CF6", // purple
  "#EC4899", // pink
];

const TodayHistoryCompact = ({ logs }) => {
  // Extract unique habit names
  const uniqueHabits = [...new Set(logs.map((log) => log.habit))];

  // Map habit to color
  const habitColorMap = {};
  uniqueHabits.forEach((habit, idx) => {
    habitColorMap[habit] = habitColors[idx % habitColors.length];
  });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-6 w-full max-w-2xl mx-auto mt-6">
      <div className="flex items-center gap-3 mb-4">
        <Flame size={24} className="text-indigo-600" />
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
          Today's Habit History
        </h2>
      </div>

      {/* Optional Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="py-2 px-4 text-gray-600 dark:text-gray-300">Time</th>
              <th className="py-2 px-4 text-gray-600 dark:text-gray-300">Habit</th>
              <th className="py-2 px-4 text-gray-600 dark:text-gray-300">Status</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, idx) => (
              <tr key={idx} className="border-b border-gray-100 dark:border-gray-700">
                <td className="py-2 px-4 text-gray-700 dark:text-gray-200">{log.timestamp}</td>
                <td className="py-2 px-4 text-gray-700 dark:text-gray-200">{log.habit}</td>
                <td className="py-2 px-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      log.done ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                    }`}
                  >
                    {log.done ? "Done" : "Missed"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TodayHistoryCompact;
