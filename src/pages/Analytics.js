import React from 'react';
import { motion } from 'framer-motion';
import { useTask } from '../context/TaskContext';

const Analytics = () => {
  const { tasks } = useTask();

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const completionRate = totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0;

  const stats = [
    { label: 'Total Tasks', value: totalTasks, color: '#007bff' },
    { label: 'Completed', value: completedTasks, color: '#28a745' },
    { label: 'Pending', value: pendingTasks, color: '#ffc107' },
    { label: 'Completion Rate', value: `${completionRate}%`, color: '#17a2b8' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="page-header">
        <h1>Task Analytics</h1>
        <p>Track your productivity and progress</p>
      </div>

      <div className="analytics-grid">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="stat-card"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            style={{ borderLeft: `4px solid ${stat.color}` }}
          >
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {tasks.length > 0 && (
        <motion.div
          className="recent-tasks"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h3>Recent Tasks</h3>
          <div className="task-breakdown">
            {tasks
              .slice(-5)
              .reverse()
              .map((task, index) => (
                <motion.div
                  key={task.id}
                  className="breakdown-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <span className={`task-status ${task.completed ? 'completed' : 'pending'}`}>
                    {task.completed ? '✓' : '○'}
                  </span>
                  <span className="task-text">{task.text}</span>
                  <span className="task-date">{task.createdAt}</span>
                </motion.div>
              ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Analytics;
