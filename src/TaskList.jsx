import Todo from "./Todo";

function TaskList({ todos, onChange, onRemove }) {
  return (
    <ul className="flex flex-column items-start justify-stretch gap-2">
      {todos.map((t) => {
        <Todo
          completed={t.completed}
          createAt={t.createAt}
          content={t.content}
          onChange={onChange}
          onRemove={onRemove}
        />;
      })}
    </ul>
  );
}

export default TaskList;
