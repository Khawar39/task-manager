import { useState } from 'react';

function TaskItem({ task, onToggleTask, onDeleteTask, onEditTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);
  const [error, setError] = useState('');

  const handleSave = () => {
    const trimmedText = editedText.trim();

    if (!trimmedText) {
      setError('Task cannot be empty.');
      return;
    }

    onEditTask(task.id, trimmedText);
    setIsEditing(false);
    setError('');
  };

  const handleCancel = () => {
    setEditedText(task.text);
    setIsEditing(false);
    setError('');
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleTask(task.id)}
          aria-label="Mark task as completed"
        />

        {isEditing ? (
          <div className="edit-area">
            <input
              type="text"
              value={editedText}
              onChange={(event) => {
                setEditedText(event.target.value);
                setError('');
              }}
            />

            {error && <p className="error-message">{error}</p>}
          </div>
        ) : (
          <span>{task.text}</span>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="btn-secondary" type="button" onClick={handleSave}>
              Save
            </button>

            <button className="btn-light" type="button" onClick={handleCancel}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              className="btn-secondary"
              type="button"
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>

            <button
              className="btn-danger"
              type="button"
              onClick={() => onDeleteTask(task.id)}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default TaskItem;
