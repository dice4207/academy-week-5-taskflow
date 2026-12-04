import { useState } from 'react';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskCard from './components/TaskCard.jsx';

export default function App() {
  const [tasks, setTasks] = useState([{ id: 'demo', title: 'Build a React task card', status: 'todo' }]);
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? tasks : tasks.filter(task => task.status === filter);
  function add(title) {
    const task = { id: crypto.randomUUID(), title, status: 'todo' };
    setTasks(items => [...items, task]);
  }
  function complete(id) {
    setTasks(items => items.map(task => task.id === id ? { ...task, status: 'done' } : task));
  }
  return <main>
    <Header openCount={tasks.filter(task => task.status === 'todo').length} />
    <TaskForm onAdd={add} />
    <label htmlFor="filter">Filter by status</label>
    <select id="filter" value={filter} onChange={event => setFilter(event.target.value)}>
      <option value="all">All</option><option value="todo">Open</option><option value="done">Done</option>
    </select>
    {visible.length === 0 && <p>No tasks match this filter.</p>}
    <ul className="task-grid">{visible.map(task => <TaskCard key={task.id} task={task} onComplete={complete} />)}</ul>
  </main>;
}
