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
    <div className="flex flex-row justify-between p-4 rounded-lg bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 border border-gray-300 dark:border-gray-600">
      <Badge count={pendingCount} content={"pending"} />
      <Badge count={completeCount} content={"complete"} />
      <Badge count={totalCount} content={"total"} />
    </div>
  );
}

export default StatusBar;
