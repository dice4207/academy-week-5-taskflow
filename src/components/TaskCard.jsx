export default function TaskCard({ task, onComplete }) {
  const completed = task.status === 'done';

  return <li className="task-card">
    <strong>{task.title}</strong>
    <span>{completed ? 'Done' : 'Open'}</span>
    <button type="button" disabled={completed} onClick={() => onComplete(task.id)}>
      {completed ? 'Completed' : 'Complete'}
    </button>
  </li>;
}
