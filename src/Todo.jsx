function Todo(props) {
  return (
    <li
      className="flex justify-stretch items-center"
      completed={props.completed}>
      <input
        type="checkbox"
        className="checkbox checkbox-success"
        onClick={props.onChange}
      />
      <span className="text-lg text-gray-900">{props.content}</span>
      <span className="text-lg text-gray-800">{props.createAt}</span>
      <button
        className="text-gray-500 dark:text-gray-40 hover:text-cyan-400 ml-2"
        onClick={props.onRemove}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </li>
  );
}

export default Todo;
