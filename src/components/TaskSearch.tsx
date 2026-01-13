import { useTaskContext } from '../context/TaskContext';

export function TaskSearch() {
  const { searchQuery, setSearchQuery } = useTaskContext();

  return (
    <div className="search-container">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search tasks..."
        className="search-input"
      />
      {searchQuery && (
        <button
          onClick={() => setSearchQuery('')}
          className="search-clear-btn"
          title="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
