function TodoItem({
  id,
  todoName,
  todoDate,
  completed,
  onDeleteClick,
  onToggleComplete,
}) {
  // Format the date to show only the date part (YYYY-MM-DD)
  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div
      className={`flex flex-col sm:flex-row items-center justify-between p-4 mb-3 rounded-lg ${
        completed ? "bg-[#703fee] " : "bg-[#8758ff]"
      } shadow-sm hover:shadow-md transition-shadow`}
    >
      <div className="flex items-center mb-2 sm:mb-0 sm:flex-1">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onToggleComplete(id)}
          className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 mr-3"
        />
        <span
          className={`font-medium transition duration-200 ${
            completed
              ? "text-gray-400 line-through italic blur-[0.3px]"
              : "text-white"
          }`}
        >
          {todoName}
        </span>
      </div>
      <div className="text-[#ffffff62] mb-2 sm:mb-0 sm:w-1/3">
        {formatDate(todoDate)}
      </div>
      <div>
        <button
          type="button"
          className={`px-4 py-2 rounded-lg font-bold focus:outline-none hover:shadow-[0_0_10px_white]  focus:ring-2 focus:ring-offset-2 transition-colors ${
            completed
              ? "bg-gray-400 text-gray-500 hover:shadow-[0_0_10px_white] cursor-not-allowed" // <-- Disabled style
              : "bg-white text-[#8758ff] hover:bg-gray-100 focus:ring-white-500"
          }`}
          onClick={() => onDeleteClick(id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

import PropTypes from "prop-types";

TodoItem.propTypes = {
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  todoName: PropTypes.string.isRequired,
  todoDate: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
  completed: PropTypes.bool.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
  onToggleComplete: PropTypes.func.isRequired,
};

export default TodoItem;
