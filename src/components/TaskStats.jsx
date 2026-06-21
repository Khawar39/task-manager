function TaskStats({ totalTasks, completedTasks, remainingTasks }) {
  return (
    <section className="task-stats" aria-label="Task statistics">
      <div className="stat-card">
        <span>{totalTasks}</span>
        <p>Total</p>
      </div>

      <div className="stat-card">
        <span>{completedTasks}</span>
        <p>Completed</p>
      </div>

      <div className="stat-card">
        <span>{remainingTasks}</span>
        <p>Remaining</p>
      </div>
    </section>
  );
}

export default TaskStats;
