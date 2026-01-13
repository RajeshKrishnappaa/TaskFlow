import { useTaskContext } from '../context/TaskContext';
import { TaskItem } from './TaskItem';

export function TaskList() {
  const { tasks } = useTaskContext();

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
}
