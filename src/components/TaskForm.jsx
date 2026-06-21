import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [taskText, setTaskText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedTask = taskText.trim();

    if (!trimmedTask) {
      setError('Please enter a task before adding it.');
      return;
    }

    onAddTask(trimmedTask);
    setTaskText('');
    setError('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <input
          type="text"
          value={taskText}
          placeholder="Add a new task..."
          onChange={(event) => {
            setTaskText(event.target.value);
            setError('');
          }}
        />

        <button type="submit">Add Task</button>
      </div>

      {error && <p className="error-message">{error}</p>}
    </form>
  );
}

export default TaskForm;
