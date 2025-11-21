import React from 'react';
import { motion } from 'framer-motion';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useTask } from '../context/TaskContext';

const Home = () => {
  const { tasks, dispatch } = useTask();

  const addTask = taskText => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      createdAt: new Date().toLocaleDateString(),
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
  };

  const deleteTask = taskId => {
    dispatch({ type: 'DELETE_TASK', payload: taskId });
  };

  const toggleTaskCompletion = taskId => {
    dispatch({ type: 'TOGGLE_TASK', payload: taskId });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="page-header">
        <h1>Task Dashboard</h1>
        <p>Manage your daily tasks efficiently</p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <TaskForm onAddTask={addTask} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <TaskList
          tasks={tasks}
          onDeleteTask={deleteTask}
          onToggleCompletion={toggleTaskCompletion}
        />
      </motion.div>
    </motion.div>
  );
};

export default Home;
