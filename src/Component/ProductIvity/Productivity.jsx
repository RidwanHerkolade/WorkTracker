import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Plus, Trash2, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import Form from '../Form/Form';
import Notification from '../Notification/Notification';
import { useAddContext } from '../Context/ContextProvider';

const Productivity = () => {

  const {
  activeTaskId,
  tasks,
  timeLeft,
  isRunning,
  mode,
  toggleTimer,
  resetTimer,
  formatTime,
  totalSessions,
  activeTasks,
  notification,
  setNotification
} = useAddContext();
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-3 sm:p-6 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-48 h-48 sm:w-72 sm:h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-56 h-56 sm:w-80 sm:h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
      </div>
      {notification && (
        <Notification 
          message={notification.message} 
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <div className="max-w-6xl mx-auto relative z-10 ">
        <section className="text-center mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">Focus Timer</h1>
          <p className="text-sm sm:text-base text-purple-200">Stay productive with the Pomodoro technique</p>
        </section>
        <div className=" md:grid-cols-3 gap-6 w-full my-8">
          {/* Timer Section */}
          <section className="md:col-span-2 backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 border border-white/20 w-full">
            <div className="text-center mb-4 sm:mb-6">
              <div className={`inline-block px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold mb-4 backdrop-blur-sm ${
                mode === 'work' 
                  ? 'bg-indigo-500/30 text-indigo-100 border border-indigo-300/30' 
                  : 'bg-green-500/30 text-green-100 border border-green-300/30'
              }`}>
                {mode === 'work' ? '🎯 Focus Time' : '☕ Break Time'}
              </div>
            </div>
            <div className="relative">
              <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 mx-auto mb-6 sm:mb-8 relative">
                <svg className="transform -rotate-90 w-full h-full">
                  <circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    stroke="rgba(255, 255, 255, 0.1)"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    stroke={mode === 'work' ? '#818cf8' : '#34d399'}
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={2 * Math.PI * 112}
                    strokeDashoffset={2 * Math.PI * 112 * (1 - timeLeft / (mode === 'work' ? 25 * 60 : 5 * 60))}
                    strokeLinecap="round"
                    className="transition-all duration-1000 drop-shadow-lg"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
                    {formatTime(timeLeft)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <button
                onClick={toggleTimer}
                className={`flex items-center justify-center gap-2 px-6 sm:px-8 py-3 rounded-full font-semibold transition-all backdrop-blur-sm border ${
                  isRunning
                    ? 'bg-yellow-500/30 hover:bg-yellow-500/40 text-yellow-100 border-yellow-300/30'
                    : 'bg-indigo-500/30 hover:bg-indigo-500/40 text-indigo-100 border-indigo-300/30'
                } shadow-lg`}
              >
                {isRunning ? <Pause size={20} /> : <Play size={20} />}
                {isRunning ? 'Pause' : 'Start'}
              </button>
              <button
                onClick={resetTimer}
                className="flex items-center justify-center gap-2 px-6 sm:px-8 py-3 backdrop-blur-sm bg-white/10 hover:bg-white/20 rounded-full font-semibold text-white transition-all border border-white/20 shadow-lg"
              >
                <RotateCcw size={20} />
                Reset
              </button>
            </div>

            {activeTaskId && (
              <div className="text-center text-purple-200 text-sm sm:text-base">
                <Clock size={16} className="inline mr-2" />
                Working on: <span className="font-semibold text-white">
                  {tasks.find(t => t.id === activeTaskId)?.name}
                </span>
              </div>
            )}
            </section>
          </div>

          {/* Stats Section */}
          <div className="space-y-4 sm:space-y-6">
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl p-4 sm:p-6 border border-white/20">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="text-indigo-300" size={20} />
                <h2 className="text-lg sm:text-xl font-bold text-white">Today's Stats</h2>
              </div>
              <div className="space-y-3 sm:space-y-4">
                <div className="backdrop-blur-sm bg-indigo-500/20 rounded-2xl p-3 sm:p-4 border border-indigo-300/20">
                  <div className="text-2xl sm:text-3xl font-bold text-indigo-200">{totalSessions}</div>
                  <div className="text-xs sm:text-sm text-indigo-200/70">Sessions Completed</div>
                </div>
                <div className="backdrop-blur-sm bg-purple-500/20 rounded-2xl p-3 sm:p-4 border border-purple-300/20">
                  <div className="text-2xl sm:text-3xl font-bold text-purple-200">{activeTasks}</div>
                  <div className="text-xs sm:text-sm text-purple-200/70">Active Tasks</div>
                </div>
                <div className="backdrop-blur-sm bg-pink-500/20 rounded-2xl p-3 sm:p-4 border border-pink-300/20">
                  <div className="text-2xl sm:text-3xl font-bold text-pink-200">{tasks.filter(t => t.completed).length}</div>
                  <div className="text-xs sm:text-sm text-pink-200/70">Tasks Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Tasks Section */}
        <Form/>
      </div>
    // </div>
  );
}
export default Productivity
