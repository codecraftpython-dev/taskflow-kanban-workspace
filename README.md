# TaskFlow – Kanban Workspace

TaskFlow is a simple and responsive Kanban board built to organize tasks and track project progress. It allows users to add, move, and delete tasks across different workflow stages.

## Features

- Three task columns: To Do, In Progress, and Done.
- Add new tasks with title and priority.
- High, Medium, and Low priority labels.
- Task validation to prevent empty titles and missing priorities.
- Move tasks between columns using navigation buttons.
- Delete tasks with a confirmation dialog.
- Automatically updated task counts.
- Disabled navigation arrows at column boundaries.
- Responsive layout for desktop and mobile screens.
- Save tasks using browser localStorage.
- Tasks remain available after refreshing the page.
- Import sample tasks using the Fetch API.
- Fetch sample data from JSONPlaceholder.
- Display loading state while importing tasks.
- Handle API errors using try/catch.
- Search and filter tasks by title in real time.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- DOM Manipulation
- JavaScript Arrays
- Event Listeners and Event Delegation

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

1. Clone this repository:

   ```bash
   git clone https://github.com/codecraftpython-dev/taskflow-kanban-workspace.git
   ```

2. Open the project folder in VS Code.

3. Open `index.html` in your browser or use the Live Server extension.

## How It Works

- Tasks are stored in a JavaScript array of objects.
- The `render()` function dynamically displays tasks in their respective columns.
- Users can add tasks by submitting the form.
- Move buttons update task status.
- Delete buttons remove tasks after confirmation.
- Column counts update automatically whenever the board changes.

**Note:** Tasks are currently stored in memory and reset when the page is reloaded.

## Current Status

- Week 1: Static Kanban board UI completed.
- Week 2: Interactive task management completed.
- Week 3: Local storage, API integration, and live search completed.

## Author

**CodeCraftPython**

GitHub: https://github.com/codecraftpython-dev