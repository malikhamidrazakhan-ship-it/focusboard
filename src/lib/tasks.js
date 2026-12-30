export const FILTERS = ["all", "active", "completed"];

export function createTask({ title, notes = "", priority = "medium", dueDate = "" }) {
  const cleanTitle = title.trim();
  if (!cleanTitle) throw new Error("A task title is required.");

  return {
    id: globalThis.crypto?.randomUUID?.() ?? `task-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: cleanTitle,
    notes: notes.trim(),
    priority,
    dueDate,
    completed: false,
    createdAt: new Date().toISOString()
  };
}

export function filterTasks(tasks, filter, query = "") {
  const normalizedQuery = query.trim().toLowerCase();

  return tasks.filter((task) => {
    const matchesStatus =
      filter === "active" ? !task.completed :
      filter === "completed" ? task.completed : true;
    const matchesQuery = !normalizedQuery ||
      task.title.toLowerCase().includes(normalizedQuery) ||
      task.notes.toLowerCase().includes(normalizedQuery);

    return matchesStatus && matchesQuery;
  });
}

export function getProgress(tasks) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  return { total, completed, remaining: total - completed, percent: total ? Math.round((completed / total) * 100) : 0 };
}