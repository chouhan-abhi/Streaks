import { useEffect, useState } from "react";
import DashboardHeader from "./DashboardHeader";
import QuickStats from "./QuickStat";
import HabitList from "./HabitList";
import TodayHistoryCompact from "./TodayHistoryCompact";
import { StorageManager } from "../../utils/StorageManager";

const Dashboard = ({ user = "Abhishek" }) => {
  const [habits, setHabits] = useState([]);
  const [logs, setLogs] = useState([]);

  // Function to load habits and logs from StorageManager
  const loadData = () => {
    const loadedHabits = StorageManager.getHabits();
    setHabits(loadedHabits);

    const allLogs = loadedHabits.flatMap((habit) =>
      StorageManager.getLogs(habit.id).map((log) => ({
        ...log,
        habit: habit.title,
      }))
    );
    setLogs(allLogs);
  };

  // Load data on mount and subscribe to storage changes
  useEffect(() => {
    loadData();
    const handleStorageChange = () => loadData();
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Toggle habit doneToday and update logs in StorageManager
  const toggleHabit = (id) => {
    const updatedHabits = habits.map((h) => {
      if (h.id === id) {
        const todayIndex = h.weekData.length - 1;
        const updated = {
          ...h,
          doneToday: !h.doneToday,
          weekData: [...h.weekData],
        };
        updated.weekData[todayIndex] = updated.doneToday;

        // Persist in StorageManager
        StorageManager.update("habits", (current = []) =>
          current.map((habit) => (habit.id === id ? updated : habit))
        );

        StorageManager.addLog(id, {
          habit: updated.title,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          done: updated.doneToday,
        });

        return updated;
      }
      return h;
    });

    setHabits(updatedHabits);

    const updatedLogs = updatedHabits.flatMap((habit) =>
      StorageManager.getLogs(habit.id).map((log) => ({
        ...log,
        habit: habit.title,
      }))
    );
    setLogs(updatedLogs);
  };

  // Add a new habit and update StorageManager & state
  const addHabit = (newHabit) => {
    const updated = StorageManager.addHabit(newHabit);
    setHabits(updated.habits);

    const updatedLogs = updated.habits.flatMap((habit) =>
      StorageManager.getLogs(habit.id).map((log) => ({
        ...log,
        habit: habit.title,
      }))
    );
    setLogs(updatedLogs);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-100 p-4 relative mb-6">
      <DashboardHeader user={user} habits={habits} />
      <QuickStats habits={habits} />
      <HabitList habits={habits} toggleHabit={toggleHabit} addHabit={addHabit} />
      <TodayHistoryCompact logs={logs} />
    </div>
  );
};

export default Dashboard;
