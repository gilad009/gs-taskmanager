import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type TaskStatus = 'New' | 'Done' | 'Escalated';

export type Task = {
  id: string;
  contractNumber: string;
  name: string;
  status: TaskStatus;
  ocrBirthdate?: string;
  birthdate?: string;
  sex?: 'F' | 'M' | 'X';
  address?: string;
  doneAt?: string;
};

type TasksState = {
  items: Task[];
};

const initialState: TasksState = { items: [] };

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setItems(state, action: PayloadAction<Task[]>) {
      state.items = action.payload;
    },
    validateTask(state, action: PayloadAction<{ id: string; birthdate: string }>) {
      const { id, birthdate } = action.payload;
      const task = state.items.find(t => t.id === id);
      if (task) {
        task.birthdate = birthdate;
        task.status = 'Done';
        task.doneAt = new Date().toISOString();
      }
    },
    escalateTask(state, action: PayloadAction<{ id: string }>) {
      const { id } = action.payload;
      const task = state.items.find(t => t.id === id);
      if (task) {
        task.status = 'Escalated';
      }
    },
    restartQueue(state) {
      state.items = state.items.map(t => ({
        ...t,
        status: 'New',
        birthdate: undefined,
        doneAt: undefined,
      }));
    },
  },
});

export const { setItems, validateTask, escalateTask, restartQueue } = tasksSlice.actions;
export const tasksReducer = tasksSlice.reducer;