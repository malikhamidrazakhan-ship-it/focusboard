import { describe, expect, it } from "vitest";
import { createTask, filterTasks, getProgress } from "../lib/tasks.js";

const sampleTasks = [
  { id: "1", title: "Write project brief", notes: "Outline scope", completed: false },
  { id: "2", title: "Review pull request", notes: "Check tests", completed: true },
  { id: "3", title: "Plan release", notes: "", completed: false }
];

describe("createTask", () => {
  it("trims task text and creates an active task", () => {
    const task = createTask({ title: "  Ship update  ", notes: "  v1  ", priority: "high" });
    expect(task.title).toBe("Ship update");
    expect(task.notes).toBe("v1");
    expect(task.completed).toBe(false);
    expect(task.priority).toBe("high");
    expect(task.id).toBeTruthy();
  });

  it("rejects an empty title", () => {
    expect(() => createTask({ title: "   " })).toThrow("A task title is required.");
  });
});

describe("filterTasks", () => {
  it("filters active and completed tasks", () => {
    expect(filterTasks(sampleTasks, "active")).toHaveLength(2);
    expect(filterTasks(sampleTasks, "completed")).toHaveLength(1);
  });

  it("searches title and notes without case sensitivity", () => {
    expect(filterTasks(sampleTasks, "all", "PULL")).toHaveLength(1);
    expect(filterTasks(sampleTasks, "all", "scope")).toHaveLength(1);
  });
});

describe("getProgress", () => {
  it("calculates task totals and completion percentage", () => {
    expect(getProgress(sampleTasks)).toEqual({ total: 3, completed: 1, remaining: 2, percent: 33 });
  });

  it("handles an empty task list", () => {
    expect(getProgress([])).toEqual({ total: 0, completed: 0, remaining: 0, percent: 0 });
  });
});