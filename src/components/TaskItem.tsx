import { useState } from 'react';
import type { Task } from '../types/Task';
import { useTaskContext } from '../context/TaskContext';

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const { toggleTask, deleteTask, editTask } = useTaskContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);

  const handleSave = () => {
    if (editValue.trim()) {
      editTask(task.id, editValue);
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditValue(task.title);
    }
  };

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
      {isEditing ? (
        <input
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          autoFocus
          style={{
            flex: 1,
            padding: '5px 8px',
            border: '2px solid #667eea',
            borderRadius: '4px',
            fontSize: '1rem',
          }}
        />
      ) : (
        <span
          style={{ flex: 1, cursor: 'pointer' }}
          onDoubleClick={() => setIsEditing(true)}
          title="Double-click to edit"
        >
          {task.title}
        </span>
      )}
      <button onClick={() => deleteTask(task.id)}>Delete</button>
    </li>
  );
}
