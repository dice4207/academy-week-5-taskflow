import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { renderToStaticMarkup } from 'react-dom/server';

function buttonIn(element) {
  if (!element || typeof element !== 'object') return undefined;
  if (element.type === 'button') return element;
  return [element.props?.children].flat(Infinity).map(buttonIn).find(Boolean);
}

test('TaskCard renders a task and calls the completion callback with its ID', async () => {
  const vite = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom' });
  try {
    const { default: TaskCard } = await vite.ssrLoadModule('/src/components/TaskCard.jsx');
    const task = { id: 'check-id', title: 'Grade this task', status: 'todo' };
    const calls = [];
    const onComplete = id => calls.push(id);
    const open = TaskCard({ task, onComplete });
    assert.match(renderToStaticMarkup(open), /Grade this task/);
    const action = buttonIn(open);
    assert.ok(action, 'Add a Complete button to TaskCard');
    assert.ok(!action.props.disabled, 'An open task should be completable');
    assert.equal(typeof action.props.onClick, 'function');
    action.props.onClick();
    assert.deepEqual(calls, [task.id]);
    const completed = buttonIn(TaskCard({ task: { ...task, status: 'done' }, onComplete }));
    assert.equal(completed?.props.disabled, true, 'Disable completion for a completed task');
  } finally {
    await vite.close();
  }
});
