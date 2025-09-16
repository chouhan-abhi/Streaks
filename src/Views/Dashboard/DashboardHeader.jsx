import { Flame } from "lucide-react";

const DashboardHeader = ({ user, habits = [] }) => {
  // Calculate total streaks across all habits
  const totalStreak = habits.reduce((acc, habit) => acc + (habit.streak || 0), 0);

  return (
    <header className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-lg font-semibold text-gray-800">
          Hi, {user} 👋
        </h1>
        <p className="text-sm text-gray-500 flex items-center gap-1">
          <Flame className="text-orange-500" size={16} /> {totalStreak}-day streak
        </p>
      </div>
      <img
        src="https://avatars.githubusercontent.com/u/40578381?v=4"
        alt="User avatar"
        className="w-10 h-10 rounded-full border shadow"
      />
    </header>
  );
};

export default DashboardHeader;
