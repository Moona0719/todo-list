function ControlBar({ onAdd, onFilter }) {
  return (
    <div className="flex mb-6 group">
      <input
        id="taskInput"
        type="text"
        placeholder="Add a new task..."
        onChange={(e)=> {
          onFilter(e.target.value);
        }}
        className="flex-1 px-4 py-3 rounded-l-lg bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all duration-300 group-hover:shadow-neon-sm"
      />
      <button
        id="addTaskBtn"
        onClick={onAdd}
        className="px-5 border-2 border-gray-300 transition-all duration-300">
        Add
      </button>
    </div>
  );
}

export default ControlBar;
