import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TaskItem = ({ task, onDelete, onToggleCompletion }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      whileHover={{ scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`task-item ${task.completed ? 'completed' : ''}`}
    >
      <div className="task-content">
        <motion.input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleCompletion(task.id)}
          className="task-checkbox"
          whileTap={{ scale: 0.9 }}
        />
        <span className="task-text">{task.text}</span>
        <span className="task-date">{task.createdAt}</span>
      </div>

      <AnimatePresence>
        {isHovered && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => onDelete(task.id)}
            className="delete-btn"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            Delete
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default TaskItem;
