import React from "react";
import { CheckCircle2, Flame } from "lucide-react";

// Sample hours for a 24-hour timeline
const hoursOfDay = Array.from({ length: 24 }, (_, i) => `${i}:00`);

// Predefined colors for habits
const habitColors = [
  "#10B981", // green
  "#3B82F6", // blue
  "#F59E0B", // amber
  "#EF4444", // red
  "#8B5CF6", // purple
  "#EC4899", // pink
];

const TodayHistoryTimeline = ({ logs }) => {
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
          Today's Habit Timeline
        </h2>
      </div>

      {uniqueHabits.length === 0 ? (
        <p className="text-center text-gray-400 dark:text-gray-300 mt-8">
          No habits logged today.
        </p>
      ) : (
        <div className="space-y-6">
          {uniqueHabits.map((habit) => {
            // All logs for this habit
            const habitLogs = logs.filter((log) => log.habit === habit);
            return (
              <div key={habit} className="flex flex-col">
                {/* Habit Label */}
                <div className="flex items-center mb-2">
                  <div
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: habitColorMap[habit] }}
                  />
                  <span className="font-semibold text-gray-700 dark:text-gray-200">
                    {habit}
                  </span>
                </div>

                {/* Timeline */}
                <div className="relative flex items-center h-6 w-full">
                  {hoursOfDay.map((hour, idx) => {
                    const done = habitLogs.some(
                      (log) => parseInt(log.timestamp.split(":")[0]) === idx && log.done
                    );
                    return (
                      <div
                        key={idx}
                        className="flex-1 flex justify-center items-center"
                      >
                        {done && (
                          <CheckCircle2
                            size={16}
                            className="text-white"
                            style={{
                              backgroundColor: habitColorMap[habit],
                              borderRadius: "50%",
                              padding: 2,
                            }}
                          />
                        )}
                      </div>
                    );
                  })}
                  {/* Hour labels */}
                  <div className="absolute top-6 left-0 w-full flex justify-between text-xs text-gray-400 dark:text-gray-500">
                    {hoursOfDay.map((h, i) => (
                      <span key={i}>{i % 2 === 0 ? h : ""}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Optional table at the bottom */}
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

export default TodayHistoryTimeline;
