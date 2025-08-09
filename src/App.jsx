import { useState } from "react";
import "./App.css";

import Header from "./Header.jsx";
import StatusBar from "./StatusBar.jsx";
import ControlBar from "./ControlBar.jsx";
import TaskList from "./TaskList.jsx";

function App({ todos }) {
  const [count, setCount] = useState(0);

  handleChangeTodo = (todoId) => {};
  handleRemoveTodo = (todoId) => {};
  handleAddTodo = () => {};
  handleFilterTodo = (keyword) => {};

  return (
    <>
      <Header />
      <ControlBar onAdd = {handleAddTodo} onFilter={handleFilterTodo}/>
      <TaskList todos={todos} onChange={handleChangeTodo} onRemove = {handleRemoveTodo}/>
      <StatusBar pendingCount={8} completeCount={2} totalCount={10}/>
    </>
  );
}

export default App;
