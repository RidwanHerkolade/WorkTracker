import React, { createContext, useContext, useState, useEffect, useRef } from "react";

// Create Context
const AddContext = createContext();

export const ContextProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [activeTaskId, setActiveTaskId] = useState(null);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("work"); 
  const [completedSessions, setCompletedSessions] = useState(0);
  const intervalRef = useRef(null);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleTimerComplete();
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeLeft]);

  // Notification
   const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
  };
//   
const handleTimerComplete = () => {
    setIsRunning(false);
    if (mode === 'work') {
      setCompletedSessions(prev => prev + 1);
      if (activeTaskId) {
        const activeTask = tasks.find(t => t.id === activeTaskId);
        setTasks(tasks.map(task => 
          task.id === activeTaskId 
            ? { ...task, sessionsCompleted: task.sessionsCompleted + 1 }
            : task
        ));
        // Check if task is completed
        if (activeTask && activeTask.completed) {
          showNotification('Amazing! You completed a task! Keep up the great work!', 'success');
        } else {
          showNotification('Session complete! Have you finished this task? Mark it as done when ready!', 'encouragement');
        }
      } else {
        showNotification('Great focus session! Don\'t forget to track your progress by selecting a task!', 'encouragement');
      }
      
      setMode('break');
      setTimeLeft(5 * 60);
    } else {
      showNotification('Break time over! Ready to focus again?', 'info');
      setMode('work');
      setTimeLeft(25 * 60);
    }
  };

  
  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(mode === 'work' ? 25 * 60 : 5 * 60);
  };

  // Format time (mm:ss)
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}`;
  };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, {
        id: Date.now(),
        name: newTask,
        sessionsCompleted: 0,
        completed: false,
        createdAt: new Date().toISOString()
      }]);
      setNewTask('');
      showNotification(' Task added! Select it to start tracking your progress.', 'success');
    }
  };

  // Toggle completion of a task
  const toggleTaskComplete = (id) => {
    const task = tasks.find(t => t.id === id);
    const newCompletedState = !task.completed;
    
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: newCompletedState } : task
    ));

    if (newCompletedState) {
      showNotification('Congratulations! Task completed! You\'re crushing it!', 'success');
    } else {
      showNotification('Task unmarked. Let\'s finish strong!', 'encouragement');
    }
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Count active (incomplete) tasks
  const totalSessions = tasks.reduce((sum, task) => sum + task.sessionsCompleted, 0);
  const activeTasks = tasks.filter(t => !t.completed).length;

  // RETURN MUST BE INSIDE THE FUNCTION
  return (
    <AddContext.Provider
      value={{
        tasks,
        setTasks,
        activeTaskId,
        setActiveTaskId,
        toggleTaskComplete,
        deleteTask,
        timeLeft,
        resetTimer,
        toggleTimer,
        isRunning,
        mode,
        newTask,
        setNewTask,
        addTask,
        completedSessions,
        totalSessions,
        formatTime,
        activeTasks,
        notification,
        setNotification
      }}
    >
      {children}
    </AddContext.Provider>
  );
};

// Custom Hook
export const useAddContext = () => useContext(AddContext);
