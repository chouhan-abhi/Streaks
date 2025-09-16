import { useEffect, useState } from "react";
import { CheckCircle2, Flame, Dumbbell, BookOpen, Moon, Heart, Apple, Star } from "lucide-react";
import { StorageManager } from "../utils/StorageManager";

const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];

const Category = {
  sports: { icon: <Dumbbell size={36} className="text-white" />, bg: "from-indigo-500 to-purple-500" },
  work: { icon: <BookOpen size={36} className="text-white" />, bg: "from-pink-500 to-rose-500" },
  mind: { icon: <Star size={36} className="text-white" />, bg: "from-orange-400 to-red-500" },
  sleep: { icon: <Moon size={36} className="text-white" />, bg: "from-green-400 to-emerald-600" },
  health: { icon: <Heart size={36} className="text-white" />, bg: "from-emerald-500 to-teal-500" },
  diet: { icon: <Apple size={36} className="text-white" />, bg: "from-cyan-500 to-sky-500" },
  misc: { icon: <Flame size={36} className="text-white" />, bg: "from-yellow-400 to-amber-500" },
};

const HabitCard = ({ habitId }) => {
  const [habit, setHabit] = useState(() => {
    return StorageManager.getHabits().find((h) => h.id === habitId) || {};
  });

  const category = Category[habit.category] || Category.misc;
  const completedDays = habit.weekData?.filter(Boolean).length || 0;
  const [progress, setProgress] = useState(0);

  // Animate progress ring
  useEffect(() => {
    const timeout = setTimeout(() => setProgress((completedDays / 7) * 100), 100);
    return () => clearTimeout(timeout);
  }, [completedDays]);

  // Listen to localStorage changes
  useEffect(() => {
    const handleStorageChange = () => {
      const updated = StorageManager.getHabits().find((h) => h.id === habitId);
      if (updated) setHabit(updated);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [habitId]);

  const toggleHabit = () => {
    if (!habit.id) return;

    const todayIndex = habit.weekData.length - 1;
    const updatedHabit = {
      ...habit,
      doneToday: !habit.doneToday,
      weekData: [...habit.weekData],
    };
    updatedHabit.weekData[todayIndex] = updatedHabit.doneToday;

    // Update habit in StorageManager
    StorageManager.update("habits", (current = []) =>
      current.map((h) => (h.id === habitId ? updatedHabit : h))
    );

    // Add log
    StorageManager.update("logs", (current = {}) => {
      if (!current[habitId]) current[habitId] = [];
      current[habitId].push({
        habit: updatedHabit.title,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        done: updatedHabit.doneToday,
      });
      return current;
    });

    setHabit(updatedHabit);
  };

  if (!habit.id) return null;

  return (
    <div
      onClick={toggleHabit}
      className={`relative flex flex-col items-center p-6 rounded-3xl shadow-lg cursor-pointer w-72 min-h-[340px]
        transition-transform hover:shadow-2xl hover:scale-105
        ${habit.doneToday ? "bg-emerald-50" : "bg-white"}`}
    >
      {/* Title */}
      <h3 className="text-center font-bold text-lg text-gray-800 mb-4">{habit.title}</h3>

      {/* Category Icon with Progress Ring and Done Badge */}
      <div className="relative mb-6 flex items-center justify-center w-28 h-28">
        <svg className="absolute w-28 h-28 rotate-[-90deg]" viewBox="0 0 36 36">
          <circle className="text-gray-200" strokeWidth="3" stroke="currentColor" fill="transparent" r="16" cx="18" cy="18" />
          <circle
            className="text-emerald-400"
            strokeWidth="3"
            strokeDasharray={`${progress} 100`}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="16"
            cx="18"
            cy="18"
            style={{ transition: "stroke-dasharray 1s ease-out" }}
          />
        </svg>

        <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${category.bg} flex items-center justify-center shadow-md`}>
          {category.icon}
        </div>

        {habit.doneToday && (
          <div className="absolute -top-0 -right-0 bg-emerald-500 rounded-full p-1 shadow">
            <CheckCircle2 size={20} className="text-white" />
          </div>
        )}
      </div>

      {/* Week Tracker */}
      <div className="flex justify-between w-full px-6 mb-8 gap-1">
        {daysOfWeek.map((day, idx) => {
          const done = habit.weekData?.[idx];
          return (
            <div key={idx} className="flex flex-col items-center text-xs">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center transition-all
                  ${done ? "bg-emerald-500 text-white" : "bg-gray-200"} hover:bg-emerald-300`}
              ></span>
              <span className="mt-1 text-gray-400">{day}</span>
            </div>
          );
        })}
      </div>

      {/* Streak Counter */}
      <div className="mt-auto flex items-center gap-2 bg-indigo-600 text-white px-4 py-1.5 rounded-full shadow-md">
        <Flame size={16} />
        <span className="font-semibold">{habit.streak}-day streak</span>
      </div>
    </div>
  );
};

export default HabitCard;
