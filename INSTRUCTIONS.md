# TaskFlow React · Vite
Use Node.js 24 LTS. Run npm ci and npm run dev. Open the printed local URL.

1. Trace App → Header, TaskForm, and TaskCard. App owns the task array; TaskForm owns the draft input.
2. Finish TaskCard with title, status, and a Complete button. Call onComplete(task.id) and disable the button when done.
3. Verify add, complete, filter, and empty results. Use stable IDs as keys. Explain why new arrays are used to update state.
4. Run npm run build. Import the repository in Vercel or Netlify as a Vite app. Use npm run build and dist. Share the deployed link and test results.

## Automated grading

Run `npm test`. It checks the TaskCard completion callback and disabled state, then builds the Vite app. The TaskCard starter will fail until the button is implemented.

Open a pull request targeting `main` and complete the submission checklist. The Autograde Submission check runs when you open or update the pull request.
