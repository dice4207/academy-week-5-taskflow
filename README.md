# TaskFlow React App · Week 5

Start with [INSTRUCTIONS.md](./INSTRUCTIONS.md). This is a standalone academy lab template with its own baseline and student exercises.

## How task state updates

App owns the task array and passes each task and a completion callback to TaskCard. Adding a task creates a new array. Completing a task creates a new array and replaces only the matching task object. React can detect the state change while the existing task IDs keep each card tied to the same task.

GitHub Pages preview: https://dice4207.github.io/academy-week-5-taskflow/
