import React, { createContext, useContext, useReducer, useEffect } from 'react';

const TaskContext = createContext();

// Actions
export const ACTIONS = {
  ADD_TASK: 'ADD_TASK',
  DELETE_TASK: 'DELETE_TASK',
  TOGGLE_TASK: 'TOGGLE_TASK',
  SET_TASKS: 'SET_TASKS',
  EDIT_TASK: 'EDIT_TASK',
};

// Reducer
const taskReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_TASKS:
      return { tasks: action.payload };

    case ACTIONS.ADD_TASK:
      return {
        tasks: [...state.tasks, action.payload],
      };

    case ACTIONS.DELETE_TASK:
      return {
        tasks: state.tasks.filter(task => task.id !== action.payload),
      };

    case ACTIONS.TOGGLE_TASK:
      return {
        tasks: state.tasks.map(task =>
          task.id === action.payload ? { ...task, completed: !task.completed } : task
        ),
      };

    case ACTIONS.EDIT_TASK:
      return {
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? { ...task, text: action.payload.text } : task
        ),
      };

    default:
      return state;
  }
};

// Initial state
const initialState = {
  tasks: [],
};

// Provider Component
export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      dispatch({
        type: ACTIONS.SET_TASKS,
        payload: JSON.parse(savedTasks),
      });
    }
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(state.tasks));
  }, [state.tasks]);

  // Context value
  const value = {
    tasks: state.tasks,
    dispatch,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

// Custom hook
export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};
