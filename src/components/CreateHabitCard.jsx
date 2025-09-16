import { useEffect, useState } from "react";
import { Flame, Dumbbell, BookOpen, Moon, Heart, Apple, Star } from "lucide-react";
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

const CreateHabitCard = ({ show, onClose }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("misc");


const handleSave = () => {
  if (!title.trim()) {
    alert("Please enter a habit title");
    return;
  }

  const habit = {
    id: Date.now(),
    title,
    description,
    category,
    streak: 0,
    doneToday: false,
    weekData: [false, false, false, false, false, false, false],
    logs: [],
  };

  // Save to localStorage using the manager
  StorageManager.addHabit(habit);

  // Reset form
  setTitle("");
  setDescription("");
  setCategory("misc");

  // Close overlay
  onClose();
};

  if (!show) return null;

  const categoryKeys = Object.keys(Category);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl max-w-md w-full p-6 relative flex flex-col gap-4 animate-fadeIn">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 text-center">
          Create New Habit
        </h2>

        {/* Inputs */}
        <input
          type="text"
          placeholder="Habit Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
        />

        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
        />

        {/* Category Selection */}
        <div className="flex flex-wrap gap-2 justify-center">
          {categoryKeys.map((key) => (
            <div
              key={key}
              onClick={() => setCategory(key)}
              className={`flex items-center justify-center w-12 h-12 rounded-full cursor-pointer transform transition ${
                category === key ? "scale-110 shadow-lg" : ""
              } bg-gradient-to-r ${Category[key].bg}`}
            >
              {Category[key].icon}
            </div>
          ))}
        </div>

        {/* Live Preview */}
        <div className="mt-4">
          <h3 className="text-center font-bold text-gray-800 dark:text-gray-200 mb-2">
            {title || "Preview Title"}
          </h3>

          <div className={`w-28 h-28 rounded-full flex items-center justify-center shadow-md mx-auto mb-2 bg-gradient-to-r ${Category[category].bg}`}>
            {Category[category].icon}
          </div>

          <p className="text-center text-gray-500 dark:text-gray-400 mb-2">
            {description || "Preview Description"}
          </p>

          <div className="flex justify-between w-full px-6 mb-2">
            {daysOfWeek.map((day, idx) => (
              <div key={idx} className="flex flex-col items-center text-xs">
                <span className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center"></span>
                <span className="mt-1 text-gray-400">{day}</span>
              </div>
            ))}
          </div>

          <div className="mt-2 flex items-center gap-2 bg-indigo-600 text-white px-4 py-1.5 rounded-full shadow-md justify-center mx-auto">
            <Flame size={16} />
            <span className="font-semibold">0-day streak</span>
          </div>
        </div>

        {/* Action Buttons */}
        <button
          onClick={handleSave}
          className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Save Habit
        </button>

        <button
          onClick={onClose}
          className="w-full bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white py-2 rounded-lg font-semibold hover:bg-gray-400 dark:hover:bg-gray-500 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default CreateHabitCard;
