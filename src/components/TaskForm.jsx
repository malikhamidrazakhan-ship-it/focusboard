import { useState } from "react";
import { Plus } from "lucide-react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    onAdd({ title, notes, priority, dueDate });
    setTitle("");
    setNotes("");
    setPriority("medium");
    setDueDate("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <span className="eyebrow">CAPTURE A THOUGHT</span>
          <h2>Add a task</h2>
        </div>
        <span className="form-icon"><Plus size={19} /></span>
      </div>
      <label className="sr-only" htmlFor="task-title">Task title</label>
      <input
        id="task-title"
        className="title-input"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="What needs your attention?"
        maxLength={120}
        required
      />
      <label className="sr-only" htmlFor="task-notes">Notes (optional)</label>
      <textarea
        id="task-notes"
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        placeholder="Add a little context (optional)"
        rows="2"
        maxLength={500}
      />
      <div className="form-bottom">
        <div className="form-options">
          <label>
            <span className="sr-only">Priority</span>
            <select value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option value="low">Low priority</option>
              <option value="medium">Medium priority</option>
              <option value="high">High priority</option>
            </select>
          </label>
          <label className="date-field">
            <span className="sr-only">Due date</span>
            <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
          </label>
        </div>
        <button className="primary-button" type="submit"><Plus size={16} /> Add task</button>
      </div>
    </form>
  );
}