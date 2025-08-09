function Badge({ count, content }) {
  return (
    <div className="flex flex-col">
      <h3 className="text-2xl text-blue-600">{count}</h3>
      <p className="text-xl text-gray-600 dark:text-gray-300">{content}</p>
    </div>
  );
}

function StatusBar({ pendingCount, completeCount, totalCount }) {
  return (
    <div className="flex flex-row rounded bg-gray-400 dark:bg-gray-800">
      <Badge count={pendingCount} content={"pending"} />
      <Badge count={completeCount} content={"complete"} />
      <Badge count={totalCount} content={"total"} />
    </div>
  );
}

export default StatusBar;
