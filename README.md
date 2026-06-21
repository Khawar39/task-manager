# React Task Manager

A clean and responsive task manager application built with **Vite**, **React.js**, **JavaScript**, and **plain CSS**. This project allows users to manage daily tasks by adding, editing, deleting, completing, and filtering tasks.

The app also saves tasks in `localStorage`, so the task list remains available even after refreshing the browser.

## Features

- Add new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed
- Filter tasks by:
  - All
  - Active
  - Completed
- View task statistics:
  - Total tasks
  - Completed tasks
  - Remaining tasks
- Prevent empty task submissions with validation
- Save tasks using `localStorage`
- Responsive layout for desktop and mobile devices
- Clean and beginner-friendly React component structure

## Tech Stack

- Vite
- React.js
- JavaScript
- Plain CSS
- localStorage

## Screenshot

![Task Manager Screenshot](./screenshots/screenshot.png)

## Live Demo

Live demo: [https://khawar-task-manager.netlify.app/](https://khawar-task-manager.netlify.app/)

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/react-task-manager.git
```

Navigate into the project folder:

```bash
cd react-task-manager
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the app in your browser:

```txt
http://localhost:5173
```

## Usage

1. Type a task into the input field.
2. Click the **Add Task** button to add it to the list.
3. Use the checkbox to mark a task as completed.
4. Click **Edit** to update a task.
5. Click **Delete** to remove a task.
6. Use the filter buttons to view all, active, or completed tasks.
7. Refresh the page and your tasks will still be saved.

## How localStorage Works

The app stores tasks in the browser using `localStorage`.

When the app first loads, it checks if saved tasks already exist:

```js
const savedTasks = localStorage.getItem(STORAGE_KEY);
```

If saved tasks are found, they are converted from a JSON string back into a JavaScript array using `JSON.parse()`.

Whenever the task list changes, the app saves the updated tasks:

```js
localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
```

Because `localStorage` can only store strings, the task array is converted to a string with `JSON.stringify()` before saving.

## What I Learned

While building this project, I practiced:

- Creating reusable React components
- Managing state with the `useState` hook
- Saving and loading data with the `useEffect` hook
- Working with browser `localStorage`
- Passing props between components
- Rendering lists with `.map()`
- Filtering data based on user actions
- Handling form input and validation
- Building a responsive layout with plain CSS

## Future Improvements

- Add due dates for tasks
- Add task priority levels
- Add task categories
- Add a dark mode toggle
- Add drag-and-drop task reordering
- Add a clear completed tasks button
- Add animations for adding and deleting tasks

## Project Structure

```txt
react-task-manager/
├── index.html
├── package.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── TaskForm.jsx
        ├── TaskList.jsx
        ├── TaskItem.jsx
        ├── TaskFilter.jsx
        └── TaskStats.jsx
```

## Author

Created by `Khawar Hussain`.
