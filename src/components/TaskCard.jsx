export default function TaskCard({ task, onComplete }) {
  // TODO: Show task status and call onComplete(task.id) from a button.
  // Disable completion when the task is already done.
  return <li className="task-card"><strong>{task.title}</strong></li>;
}
