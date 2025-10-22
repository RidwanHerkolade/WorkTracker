import React from "react";
import { useAddContext } from "../Context/ContextProvider";
import { Plus, Trash2, CheckCircle2 } from 'lucide-react';
const Form = () => {
  const { activeTaskId, setActiveTaskId, toggleTaskComplete, deleteTask, newTask, tasks, setNewTask, addTask } = useAddContext();
  return (
    <div className="mt-4 sm:mt-6 backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 border border-white/20">
      <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">
        Your Tasks
      </h2>
      <div className="flex flex-col sm:flex-row gap-2 mb-4 sm:mb-6">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyUp={(e) => e.key === "Enter" && addTask()}
          placeholder="Add a new task..."
          className="flex-1 px-4 py-3 backdrop-blur-sm bg-white/10 border-2 border-white/20 rounded-xl focus:border-indigo-400/50 focus:outline-none text-white placeholder-white/50 text-sm sm:text-base"
        />
        <button
          onClick={addTask}
          className="px-6 py-3 backdrop-blur-sm bg-indigo-500/30 hover:bg-indigo-500/40 text-indigo-100 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all border border-indigo-300/30 shadow-lg"
        >
          <Plus size={20} />
          Add
        </button>
      </div>

      <div className="space-y-3">
        {tasks.length === 0 ? (
          <div className="text-center py-8 sm:py-12 text-purple-200/60">
            <CheckCircle2
              size={40}
              className="mx-auto mb-3 opacity-50 sm:w-12 sm:h-12"
            />
            <p className="text-sm sm:text-base">
              No tasks yet. Add one to get started!
            </p>
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl border-2 transition-all backdrop-blur-sm ${
                activeTaskId === task.id
                  ? "border-indigo-400/50 bg-indigo-500/20"
                  : task.completed
                  ? "border-white/10 bg-white/5"
                  : "border-white/20 bg-white/10 hover:bg-white/15"
              }`}
            >
              <div className="flex items-center gap-3 sm:gap-4 flex-1 w-full">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTaskComplete(task.id)}
                  className="w-5 h-5 text-indigo-400 rounded cursor-pointer flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div
                    className={`font-semibold text-sm sm:text-base break-words ${
                      task.completed
                        ? "line-through text-white/40"
                        : "text-white"
                    }`}
                  >
                    {task.name}
                  </div>
                  <div className="text-xs sm:text-sm text-purple-200/60">
                    {task.sessionsCompleted} sessions completed
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                {!task.completed && (
                  <button
                    onClick={() =>
                      setActiveTaskId(activeTaskId === task.id ? null : task.id)
                    }
                    className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-medium transition-all backdrop-blur-sm ${
                      activeTaskId === task.id
                        ? "bg-indigo-500/40 text-indigo-100 border border-indigo-300/30"
                        : "bg-white/10 text-white hover:bg-white/20 border border-white/20"
                    }`}
                  >
                    {activeTaskId === task.id ? "Active" : "Select"}
                  </button>
                )}
                <button
                  onClick={() => deleteTask(task.id)}
                  className="p-2 text-red-300 hover:bg-red-500/20 rounded-lg transition-all backdrop-blur-sm border border-transparent hover:border-red-300/30"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Form;
