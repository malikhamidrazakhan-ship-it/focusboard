import { CheckCheck, Search } from "lucide-react";

export default function EmptyState({ hasTasks, hasQuery }) {
  const Icon = hasQuery ? Search : hasTasks ? CheckCheck : CheckCheck;
  const title = hasQuery ? "No matching tasks" : hasTasks ? "Nothing in this view" : "A clear space to begin";
  const message = hasQuery
    ? "Try another search term or clear your search."
    : hasTasks
      ? "Switch filters to see tasks in another view."
      : "Add your first task and give your day a little direction.";

  return (
    <div className="empty-state">
      <span className="empty-icon"><Icon size={23} /></span>
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}