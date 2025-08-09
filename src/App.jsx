import { useState } from "react";
import "./App.css";

import Header from "./Header.jsx";
import StatusBar from "./StatusBar.jsx";
import ControlBar from "./ControlBar.jsx";
import TaskList from "./TaskList.jsx";

function App({ _todos }) {
  const [todos, setTodos] = useState(_todos);
  const [keyword, setKeyword] = useState("");

  /**
   * @desc  change the todo
   * @param newData data for change
   * @result void
   */
  const handleChangeTodo = (newData) => {
    const newTodos = todos.slice();

    setTodos(
      newTodos.map((t) => {
        if (t.id === newData.id) {
          t.content = newData.content;
          t.createAt = new Date().getDate().toString();
          t.completed = false;
        }
      })
    );
  };

  /**
   * @desc remove the todo with id
   * @param todoId id for remove
   * @result void
   */
  const handleRemoveTodo = (todoId) => {
    const newTodos = todos.slice();
    const index = todos.findIndex((t) => t.id === todoId);
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  /**
   * @desc add new todo at the first
   * @param newData new Data that inserted
   * @result void
   */
  const handleAddTodo = () => {
    const newData = {};
    newData.id = crypto.randomUUID();
    newData.content = keyword;
    newData.completed = false;
    newData.createAt = new Date().toLocaleDateString();

    setTodos([newData, ...todos]);
  };

  /**
   * @desc filter the todos with keywords
   * @param keyword keyword for filter
   * @result void
   */
  const handleKeywordChange = (keyword) => {
    setKeyword(keyword);
  };

  /**
   * @desc complete the task
   * @param todoId : todo's id that is created by crypto.UUID()
   * @result void
   */
  const handleCompleteTodo = (todoId) => {
    const newTodos = todos.slice();
    const index = newTodos.findIndex((t) => t.id === todoId);
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  const getPendingCount = () => {
    return todos.reduce(
      (s, cur) => (s = cur.completed === false ? s + 1 : s),
      0
    );
  };

  return (
    <div className="border shadow-teal-300 shadow-md max-w-2xl w-full p-6 rounded-lg dark:bg-gray-800 dark:text-gray-300">
      <Header />
      <ControlBar onAdd={handleAddTodo} onFilter={handleKeywordChange} />
      <TaskList
        todos={todos}
        keyword={keyword}
        onChange={handleChangeTodo}
        onComplete={handleCompleteTodo}
        onRemove={handleRemoveTodo}
      />
      <StatusBar
        pendingCount={getPendingCount()}
        completeCount={todos.length - getPendingCount()}
        totalCount={todos.length}
      />
    </div>
  );
}

export default App;
