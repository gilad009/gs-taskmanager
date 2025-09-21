import { Link } from 'react-router-dom';
import type { Task } from '../features/tasks/tasksSlice';

export default function TaskCard({ task }: { task: Task }) {
  let statusStyle = 'status-new';
  if (task.status === 'Done') statusStyle = 'status-done';
  if (task.status === 'Escalated') statusStyle = 'status-escalated';

  return (
    <li className="task-card">
      <Link to={`/task/${task.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="task-title">{task.contractNumber} — {task.name}</div>
        <div className={statusStyle}>{task.status}</div>
      </Link>
    </li>
  );
}