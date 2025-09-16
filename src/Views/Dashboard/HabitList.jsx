import { useEffect, useState } from "react";
import CreateHabitCard from "../../components/CreateHabitCard";
import HabitCard from "../../components/HabitCard";
import { Plus } from "lucide-react";
import { StorageManager } from "../../utils/StorageManager";

const HabitList = () => {
  const [habits, setHabits] = useState([]);
  const [showCreate, setShowCreate] = useState(false);

  // Load habits from StorageManager on mount
  useEffect(() => {
    setHabits(StorageManager.getHabits() || []);

    const handleStorageChange = () => {
      setHabits(StorageManager.getHabits() || []);
    };
    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Toggle habit doneToday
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

        // Update logs in StorageManager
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
    StorageManager.set("habits", updatedHabits);
  };

  const handleSave = (newHabit) => {
    StorageManager.addHabit(newHabit);
    setHabits(StorageManager.getHabits());
    setShowCreate(false);
  };

  return (
    <main className="relative">
      <h2 className="text-base font-semibold mb-4 text-gray-700">
        Today’s Habits
      </h2>

      {/* Habits List */}
      <div
        className="
          flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6
          sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-8 sm:overflow-visible
        "
      >
        {habits.length === 0 && (
          <div
            onClick={() => setShowCreate(true)}
            className="flex flex-col items-center justify-center w-72 min-h-[340px] rounded-3xl border-2 border-dashed border-gray-300 cursor-pointer transition hover:scale-105 hover:shadow-lg"
          >
            <div className="flex items-center justify-center w-20 h-20 bg-indigo-100 rounded-full mb-4">
              <Plus size={28} className="text-indigo-600" />
            </div>
            <h3 className="text-gray-500 font-semibold text-lg text-center">
              Create Your First Habit
            </h3>
          </div>
        )}

        {habits.map((habit) => (
          <HabitCard key={habit.id} habitId={habit.id} />
        ))}

        {/* Always show a "Create Habit" card at the end */}
        <div
          onClick={() => setShowCreate(true)}
          className="flex flex-col items-center justify-center w-96 min-w-[280px] min-h-[340px] rounded-3xl border-2 border-dashed border-gray-300 cursor-pointer transition hover:scale-105 hover:shadow-lg"
        >
          <div className="flex items-center justify-center w-20 h-20 bg-indigo-100 rounded-full mb-4">
            <Plus size={28} className="text-indigo-600" />
          </div>
          <h3 className="text-gray-500 font-semibold text-lg text-center">
            Add New Habit
          </h3>
        </div>
      </div>

      {/* Create Habit Modal */}
      <CreateHabitCard
        show={showCreate}
        onClose={() => setShowCreate(false)}
        onSave={handleSave}
      />
    </main>
  );
};

export default HabitList;
