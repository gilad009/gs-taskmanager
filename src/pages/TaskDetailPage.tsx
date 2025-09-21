import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { validateTask, escalateTask } from '../features/tasks/tasksSlice';
import './TaskDetailPage.css';
import { Undo2 } from 'lucide-react';

export default function TaskDetailPage() {
  const { id } = useParams();
  const items = useAppSelector(s => s.tasks.items);
  const task = items.find(t => t.id === id);
  const [birthdate, setBirthdate] = useState(task?.birthdate ?? '');
  const totalTasks = items.length;
  const index = task ? items.findIndex(t => t.id === id) + 1 : 0;
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const nextTaskId = useMemo(() => {
    if (!task) return undefined;
    const idx = items.findIndex(t => t.id === task.id);
    return items[idx + 1]?.id;
  }, [items, task]);

  function goNext() {
    if (nextTaskId) navigate(`/task/${nextTaskId}`);
    else navigate('/');
  }

  function onValidate() {
    if (!birthdate.trim() || !task) {
      alert('Please enter a birthdate.');
      return;
    }
    dispatch(validateTask({ id: task.id, birthdate }));
    goNext();
  }

  function onEscalate() {
    if (!task) return;
    dispatch(escalateTask({ id: task.id }));
    goNext();
  }

  function onSkip() {
    goNext();
  }

  if (!task) {
    return (
      <div className="app-container">
        <div className="panel">
          <p>Task not found.</p>
          <Link to="/">← Back to task list</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="layout">
        <aside className="panel sidebar">
          <ul>
            <li><Link to="/" style={{ color: 'inherit' }}><Undo2 size={24} /></Link></li>
          </ul>
        </aside>

        <section className="panel">
          <h2>{task.contractNumber} — {task.name}</h2>
          <p><strong>Task {index} of {totalTasks}</strong></p>
          <p>Status: {task.status}</p>
          <p>OCR Birthdate (detected): {task.ocrBirthdate ?? '—'}</p>

          <div className="detail-field">
            <label htmlFor="birthdate"><strong>Birthdate (entry):</strong></label><br />
            <input
              id="birthdate"
              type="date"
              value={birthdate}
              onChange={(e) => setBirthdate(e.target.value)}
              className="detail-input"
            />
          </div>

          <p>Sex: {task.sex ?? '—'}</p>
          <p>Address: {task.address ?? '—'}</p>

          <div className="actions">
            <button className="btn btn-confirm" onClick={onValidate}>Confirm</button>
            <button className="btn btn-escalate" onClick={onEscalate}>Escalate</button>
            <button className="btn btn-skip" onClick={onSkip}>Skip</button>
          </div>
        </section>

        <aside className="panel">
          <h2>KPIs</h2>
          <p><strong>Task {index} of {totalTasks}</strong></p>
        </aside>
      </div>
    </div>
  );
}