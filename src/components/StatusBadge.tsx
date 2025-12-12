interface StatusBadgeProps {
  status: "Completed" | "Ongoing";
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const isCompleted = status === "Completed";

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${
        isCompleted
          ? "bg-green-800 text-green-300"
          : "bg-yellow-800 text-yellow-300"
      }`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
