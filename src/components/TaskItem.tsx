import type { Task } from '../types/Task';
import { useTaskContext } from '../context/TaskContext';

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const { toggleTask, deleteTask } = useTaskContext();

  return (
    <li
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px',
        textDecoration: task.completed ? 'line-through' : 'none',
        opacity: task.completed ? 0.6 : 1,
        backgroundColor: task.completed ? '#f0f0f0' : 'white',
      }}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />
      <span style={{ flex: 1 }}>{task.title}</span>
      <button onClick={() => deleteTask(task.id)}>Delete</button>
    </li>
  );
}
