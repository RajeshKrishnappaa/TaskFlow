import { useTaskContext } from '../context/TaskContext';
import { TaskItem } from './TaskItem';

export function TaskList() {
  const { filteredTasks } = useTaskContext();

  if (filteredTasks.length === 0) {
    return (
      <div className="empty-state">
        <p>No tasks found. Create one to get started!</p>
      </div>
    );
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
