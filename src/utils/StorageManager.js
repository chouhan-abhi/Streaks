export class StorageManager {
  static ROOT_KEY = "streaks"; // single object in localStorage

  // ------------------ Internal Helpers ------------------ //

  static _getRoot() {
    try {
      const data = localStorage.getItem(StorageManager.ROOT_KEY);
      return data ? JSON.parse(data) : {};
    } catch (err) {
      console.error("[StorageManager:_getRoot] Error parsing root object", err);
      return {};
    }
  }

  static _setRoot(obj) {
    try {
      localStorage.setItem(StorageManager.ROOT_KEY, JSON.stringify(obj));
    } catch (err) {
      console.error("[StorageManager:_setRoot] Error saving root object", err);
    }
  }

  // ------------------ Basic Operations ------------------ //

  static get(key, fallback = null) {
    const root = StorageManager._getRoot();
    return root.hasOwnProperty(key) ? root[key] : fallback;
  }

  static set(key, value) {
    const root = StorageManager._getRoot();
    root[key] = value;
    StorageManager._setRoot(root);
  }

  static update(key, mutator, fallback = null) {
    const root = StorageManager._getRoot();
    const current = root.hasOwnProperty(key) ? root[key] : fallback;
    try {
      const updated = mutator(current);
      root[key] = updated;
      StorageManager._setRoot(root);
      return updated;
    } catch (err) {
      console.error(`[StorageManager:update] Error updating key "${key}"`, err);
      return fallback;
    }
  }

  static remove(key) {
    const root = StorageManager._getRoot();
    if (root.hasOwnProperty(key)) {
      delete root[key];
      StorageManager._setRoot(root);
    }
  }

  static clearAll() {
    StorageManager._setRoot({});
  }

  // ------------------ Use-Case Methods ------------------ //

  static addHabit(habit) {
    const root = StorageManager._getRoot();
    root.habits = root.habits || [];
    root.logs = root.logs || {};

    root.habits.push(habit);
    root.logs[habit.id] = [];

    StorageManager._setRoot(root);
    return root;
  }

  static addLog(habitId, log) {
    const root = StorageManager._getRoot();
    root.logs = root.logs || {};

    if (!root.logs[habitId]) root.logs[habitId] = [];
    root.logs[habitId].push(log);

    StorageManager._setRoot(root);
    return root;
  }

  static getHabits() {
    const root = StorageManager._getRoot();
    console.log(root);
    return root.habits || [];
  }

  static getLogs(habitId) {
    const root = StorageManager._getRoot();
    return (root.logs && root.logs[habitId]) || [];
  }
}
