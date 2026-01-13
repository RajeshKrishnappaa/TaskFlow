import { useTaskContext } from '../context/TaskContext';

export function TaskStats() {
  const { getStatistics } = useTaskContext();
  const { total, completed, percentage } = getStatistics();

  return (
    <div className="stats-container">
      <div className="stat-item">
        <span className="stat-label">Total Tasks:</span>
        <span className="stat-value">{total}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Completed:</span>
        <span className="stat-value">{completed}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Progress:</span>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
        </div>
        <span className="stat-value">{percentage}%</span>
      </div>
    </div>
  );
}
