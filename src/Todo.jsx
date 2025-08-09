function Todo({ task, onChange, onRemove, onComplete }) {
  return (
    <div className="flex justify-stretch items-center w-full">
      <input
        type="checkbox"
        className="mr-8 w-8 h-8"
        onClick={() => {
          onComplete(task.id);
        }}
      />
      <span
        className={`text-xl mr-auto ${
          task.completed ? "line-through text-gray-500" : "text-gray-900"
        }`}>
        {task.content}
        <strong className="text-lg text-gray-700 rounded bg-gray-200 p-3 ml-3">
          {task.createAt}
        </strong>
      </span>
      <button
        onClick={() => onRemove(task.id)}
        className="text-gray-500 dark:text-gray-400 hover:text-neon-pink ml-2 bg-transparent">
        ❌
      </button>
    </div>
  );
}

export default Todo;
