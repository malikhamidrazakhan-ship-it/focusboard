import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, CheckCheck, Command, Search, Sparkles } from "lucide-react";
import TaskForm from "./components/TaskForm.jsx";
import TaskItem from "./components/TaskItem.jsx";
import EmptyState from "./components/EmptyState.jsx";
import { createTask, filterTasks, getProgress } from "./lib/tasks.js";
import { loadTasks, saveTasks } from "./lib/storage.js";

const filterOptions = [
  { id: "all", label: "All tasks" },
  { id: "active", label: "In progress" },
  { id: "completed", label: "Completed" }
];

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const progress = useMemo(() => getProgress(tasks), [tasks]);
  const visibleTasks = useMemo(() => filterTasks(tasks, filter, query), [tasks, filter, query]);

  function addTask(values) {
    try {
      setTasks((current) => [createTask(values), ...current]);
    } catch {
      // The form's required field prevents empty titles in normal use.
    }
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="FocusBoard home">
          <span className="brand-mark"><CheckCheck size={19} /></span>
          <span>focusboard<span className="brand-period">.</span></span>
        </a>
        <div className="topbar-note"><span className="status-dot" /> YOUR PERSONAL WORKSPACE</div>
        <a className="github-link" href="https://github.com" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
      </header>

      <main className="main-content">
        <section className="welcome-section">
          <div>
            <div className="eyebrow welcome-eyebrow"><Sparkles size={13} /> A LITTLE MORE FOCUS</div>
            <h1>Make room for<br /><span>what matters.</span></h1>
            <p className="welcome-copy">A quieter place to collect your thoughts, set your priorities, and move good work forward.</p>
          </div>
          <div className="date-card">
            <span className="date-label">TODAY</span>
            <strong>{new Date().toLocaleDateString(undefined, { weekday: "long" })}</strong>
            <span>{new Date().toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" })}</span>
          </div>
        </section>

        <section className="overview-grid" aria-label="Task overview">
          <div className="overview-card progress-card">
            <div className="overview-top"><span>YOUR PROGRESS</span><span className="progress-number">{progress.percent}%</span></div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${progress.percent}%` }} /></div>
            <div className="overview-bottom"><strong>{progress.completed} of {progress.total}</strong><span>tasks completed</span></div>
          </div>
          <div className="overview-card stat-card">
            <span className="stat-icon active-icon"><Command size={17} /></span>
            <span className="stat-label">IN PROGRESS</span>
            <strong>{progress.remaining.toString().padStart(2, "0")}</strong>
            <span className="stat-caption">Ready for your attention</span>
          </div>
          <div className="overview-card stat-card">
            <span className="stat-icon done-icon"><CheckCheck size={17} /></span>
            <span className="stat-label">COMPLETED</span>
            <strong>{progress.completed.toString().padStart(2, "0")}</strong>
            <span className="stat-caption">Small wins add up</span>
          </div>
        </section>

        <div className="workspace-grid">
          <section className="tasks-panel">
            <div className="section-heading">
              <div><span className="eyebrow">THE PLAN</span><h2>Your tasks <span className="count-pill">{progress.total}</span></h2></div>
              <div className="search-box"><Search size={16} /><input aria-label="Search tasks" placeholder="Search tasks..." value={query} onChange={(event) => setQuery(event.target.value)} /></div>
            </div>
            <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
              {filterOptions.map((option) => (
                <button key={option.id} type="button" role="tab" aria-selected={filter === option.id} className={filter === option.id ? "filter-tab active" : "filter-tab"} onClick={() => setFilter(option.id)}>
                  {option.label}
                  {option.id === "all" && <span>{progress.total}</span>}
                </button>
              ))}
            </div>
            <div className="task-list">
              {visibleTasks.length ? visibleTasks.map((task) => <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />) : <EmptyState hasTasks={tasks.length > 0} hasQuery={Boolean(query.trim())} />}
            </div>
          </section>

          <aside className="sidebar">
            <TaskForm onAdd={addTask} />
            <div className="tip-card">
              <span className="tip-icon"><Sparkles size={16} /></span>
              <span className="eyebrow">A GENTLE REMINDER</span>
              <p>Progress isn't about doing everything. It's about giving your attention to the right next thing.</p>
              <span className="tip-footer">ONE STEP AT A TIME</span>
            </div>
          </aside>
        </div>
      </main>
      <footer className="footer"><span>FOCUSBOARD</span><span>Designed for thoughtful work.</span><span>LOCAL-FIRST · YOUR DATA STAYS HERE</span></footer>
    </div>
  );
}