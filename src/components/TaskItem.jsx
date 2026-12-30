import { CalendarDays, Check, Circle, Trash2 } from "lucide-react";

const priorityLabels = { low: "Low", medium: "Medium", high: "High" };

export default function TaskItem({ task, onToggle, onDelete }) {
  const dueLabel = task.dueDate
    ? new Date(`${task.dueDate}T00:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" })
    : null;

  return (
    <article className={`task-item ${task.completed ? "is-complete" : ""}`}>
      <button
        className="complete-button"
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? `Mark ${task.title} as active` : `Complete ${task.title}`}
        title={task.completed ? "Mark active" : "Mark complete"}
      >
        {task.completed ? <Check size={15} /> : <Circle size={19} />}
      </button>
      <div className="task-content">
        <h3>{task.title}</h3>
        {task.notes && <p>{task.notes}</p>}
        <div className="task-meta">
          <span className={`priority priority-${task.priority}`}><i />{priorityLabels[task.priority] || "Medium"}</span>
          {dueLabel && <span className="due-date"><CalendarDays size={13} />{dueLabel}</span>}
        </div>
      </div>
      <button className="delete-button" type="button" onClick={() => onDelete(task.id)} aria-label={`Delete ${task.title}`} title="Delete task">
        <Trash2 size={16} />
      </button>
    </article>
  );
}