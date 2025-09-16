const QuickStats = ({ habits }) => {
  const totalStreaks = habits.reduce((a, h) => a + h.streak, 0);
  const doneToday = habits.filter((h) => h.doneToday).length;

  return (
    <section className="grid grid-cols-3 gap-3 mb-6">
      <div className="bg-white rounded-2xl shadow p-3 text-center">
        <p className="text-xl font-bold text-indigo-600">{habits.length}</p>
        <p className="text-xs text-gray-500">Total Habits</p>
      </div>
      <div className="bg-white rounded-2xl shadow p-3 text-center">
        <p className="text-xl font-bold text-green-600">{totalStreaks}</p>
        <p className="text-xs text-gray-500">Total Streaks</p>
      </div>
      <div className="bg-white rounded-2xl shadow p-3 text-center">
        <p className="text-xl font-bold text-emerald-600">{doneToday}</p>
        <p className="text-xs text-gray-500">Done Today</p>
      </div>
    </section>
  );
};

export default QuickStats;
