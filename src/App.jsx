import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskItem from './components/TaskItem';
import TaskFilter from './components/TaskFilter';
import TaskStats from './components/TaskStats';

const STORAGE_KEY = 'react-task-manager-tasks';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (savedTasks) {
      return JSON.parse(savedTasks);
    }

    return [];
  });

  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskText) => {
    const newTask = {
      id: crypto.randomUUID(),
      text: taskText,
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTasks([newTask, ...tasks]);
  };

  const editTask = (taskId, updatedText) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, text: updatedText } : task
      )
    );
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const toggleTask = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') {
      return !task.completed;
    }

    if (filter === 'completed') {
      return task.completed;
    }

    return true;
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const remainingTasks = totalTasks - completedTasks;

  return (
    <main className="app">
      <section className="app-container">
        <header className="app-header">
          <p className="eyebrow">Daily Planner</p>
          <h1>Task Manager</h1>
          <p className="app-description">
            Add, organize, and track your daily tasks in one simple place.
          </p>
        </header>

        <TaskForm onAddTask={addTask} />

        <TaskStats
          totalTasks={totalTasks}
          completedTasks={completedTasks}
          remainingTasks={remainingTasks}
        />

        <TaskFilter activeFilter={filter} onChangeFilter={setFilter} />

        <TaskList
          tasks={filteredTasks}
          filter={filter}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          onEditTask={editTask}
        />
      </section>
    </main>
  );
}

export default App;
