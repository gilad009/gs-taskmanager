import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAppDispatch } from './app/hooks';
import { setItems } from './features/tasks/tasksSlice';
import type { Task } from './features/tasks/tasksSlice';
import TaskListPage from './pages/TaskListPage';
import TaskDetailPage from './pages/TaskDetailPage';
import './App.css';

export default function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    async function loadTasks() {
      try {
        const response = await fetch('/tasks.json');
        const tasks = (await response.json()) as Task[];
        dispatch(setItems(tasks));
      } catch (error) {
        console.error('failed to load tasks:', error);
      }
    }
    loadTasks();
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TaskListPage />} />
        <Route path="/task/:id" element={<TaskDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}