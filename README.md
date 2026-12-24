# TaskFlow – Collaborative Kanban Workspace

TaskFlow is a responsive and interactive Kanban workspace designed to organize tasks and track project progress. It allows users to create, manage, search, and move tasks across different workflow stages with persistent browser storage.

## Features

### Task Management
- Three workflow columns: To Do, In Progress, and Done.
- Add new tasks with a title, priority, and due date.
- High, Medium, and Low priority labels.
- Input validation for task creation.
- Move tasks between columns using navigation buttons.
- Delete tasks with a confirmation dialog.
- Automatically updated task counts.

### Drag and Drop
- Move task cards between columns using HTML5 Drag and Drop API.
- Visual highlighting of the target column during dragging.
- Empty columns support task dropping.
- Navigation buttons provide an alternative to dragging.

### Productivity Features
- Dynamic task completion progress bar.
- Overdue task warnings with visual indicators.
- Completed tasks are excluded from overdue warnings.
- Real-time task search and filtering.

### Data Persistence and API
- Save tasks using browser localStorage.
- Tasks remain available after refreshing the page.
- Import sample tasks using the Fetch API.
- Fetch sample data from JSONPlaceholder.
- Loading state during API requests.
- Error handling using try/catch.

### Responsive Design and Accessibility
- Responsive layout for desktop and mobile screens.
- Keyboard-accessible task movement buttons.
- Visible keyboard focus indicators.
- Mobile-friendly form and task layout.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- DOM Manipulation
- JavaScript Arrays and Objects
- Event Listeners and Event Delegation
- HTML5 Drag and Drop API
- Fetch API
- Browser localStorage

## Project Structure

```text
taskflow-kanban-workspace/
│
├── assets/
│   └── (project images, icons, etc.)
│
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/codecraftpython-dev/taskflow-kanban-workspace.git
   ```

2. Open the project folder in VS Code.

3. Open `index.html` in your browser or use the VS Code Live Server extension.

No additional dependencies or installation are required.

## How It Works

- Tasks are stored in a JavaScript array of objects.
- The `render()` function dynamically displays tasks in their respective columns.
- Event delegation handles task actions.
- Task changes are saved to browser localStorage.
- The Fetch API imports sample tasks from JSONPlaceholder.
- Search filters tasks dynamically by title.
- The progress bar calculates the percentage of completed tasks.
- Due dates are checked to identify overdue tasks.

## Screenshots

Project screenshots will be available in the `assets/` folder.

## Deployment

**Live Demo:** [Add your GitHub Pages URL here after deployment]

**GitHub Repository:** https://github.com/codecraftpython-dev/taskflow-kanban-workspace

## Project Status

- Week 1: Static Kanban board UI completed.
- Week 2: Interactive task management completed.
- Week 3: Local storage, API integration, and live search completed.
- Week 4: Drag-and-drop, responsive improvements, progress tracking, overdue warnings, and deployment preparation completed.

## Author

**CodeCraftPython**

GitHub: https://github.com/codecraftpython-dev