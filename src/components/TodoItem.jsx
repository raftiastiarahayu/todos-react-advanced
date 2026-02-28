import React from "react";
import { Trash2, Check } from "lucide-react";

export default function TodoItem({ todo, toggleComplete, removeTodo }) {
  return (
    <div
      className={`
        flex items-start justify-between
        px-5 py-4
        rounded-xl
        border border-gray-400
        transition-all duration-200
        ${
          todo.completed
            ? "bg-gray-200"
            : "bg-white hover:shadow-sm"
        }
      `}
    >
      {/* Left Section */}
      <div className="flex items-start gap-4">
        {/* Custom Checkbox */}
        <button
          onClick={() => toggleComplete(todo.id)}
          className={`
            mt-1
            w-6 h-6 min-w-6 min-h-6
            flex items-center justify-center
            rounded-full border-2
            transition-all
            ${
              todo.completed
                ? "bg-indigo-500 border-indigo-500"
                : "border-gray-500"
            }
          `}
        >
          {todo.completed && (
            <Check size={14} className="text-white" />
          )}
        </button>

        {/* Text */}
        <p
          className={`
            text-sm md:text-base wrap-break-word
            ${
              todo.completed
                ? "line-through text-gray-500"
                : "text-gray-800"
            }
          `}
        >
          {todo.text || todo.title}
        </p>
      </div>

      {/* Delete Button */}
      <button
        onClick={() => removeTodo(todo.id)}
        className="text-gray-500 hover:text-red-500 transition-colors"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}