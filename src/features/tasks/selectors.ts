import type { RootState } from "../../app/store";
import { createSelector } from "@reduxjs/toolkit";

const TASKS_PER_HOUR_TARGET = 160;

const selectTasks = (s: RootState) => s.tasks.items;

export const selectKpi = createSelector([selectTasks], (tasks) => {
  const now = Date.now();
  const oneHourAgo = now - 60 * 60 * 1000;
  const completedLastHour = tasks.filter(
    t => t.doneAt && new Date(t.doneAt).getTime() >= oneHourAgo
  ).length;
  const targetPerHour = TASKS_PER_HOUR_TARGET;
  const missingToTarget = Math.max(targetPerHour - completedLastHour, 0);
  return { completedLastHour, targetPerHour, missingToTarget };
});

export const selectTaskStats = createSelector([selectTasks], (tasks) => {
  const total = tasks.length;
  const newCount = tasks.filter(t => t.status === "New").length;
  const doneCount = tasks.filter(t => t.status === "Done").length;
  const escalatedCount = tasks.filter(t => t.status === "Escalated").length;
  const pct = (n: number) => (total ? (n / total) * 100 : 0);
  return {
    total,
    counts: { new: newCount, done: doneCount, escalated: escalatedCount },
    percentages: { new: pct(newCount), done: pct(doneCount), escalated: pct(escalatedCount) },
  };
});