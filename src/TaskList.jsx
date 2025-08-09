import Todo from "./Todo";
import { useState } from "react";

function TaskList({ todos, keyword, onChange, onRemove, onComplete }) {
  return (
    <ul className="flex flex-col items-start justify-stretch gap-2 space-y-3 mb-6">
      {todos
        .filter((t) => t.content.toLowerCase().includes(keyword.toLowerCase()))
        .map((t) => {
          return (
            <li
              key={t.id}
              className="flex items-center w-full p-4 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 hover:border-neon-blue hover:shadow-neon-sm transition-all duration-300">
              <Todo
                task={t}
                onComplete={onComplete}
                onChange={onChange}
                onRemove={onRemove}
              />
            </li>
          );
        })}
    </ul>
  );
}

export default TaskList;
