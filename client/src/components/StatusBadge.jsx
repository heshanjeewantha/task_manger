const StatusBadge = ({ status }) => {
  const isCompleted = status === 'Completed';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
        isCompleted
          ? 'bg-green-100 text-green-800'
          : 'bg-amber-100 text-amber-800'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
          isCompleted ? 'bg-green-500' : 'bg-amber-500'
        }`}
      />
      {status}
    </span>
  );
};

export default StatusBadge;
