import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="about-page"
    >
      <div className="page-header">
        <h1>About Task Manager</h1>
        <p>Your productivity companion</p>
      </div>

      <motion.div
        className="about-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <div className="feature-list">
          <motion.div
            className="feature-item"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <h3>🎯 Smart Task Management</h3>
            <p>Easily create, organize, and track your tasks with an intuitive interface.</p>
          </motion.div>

          <motion.div
            className="feature-item"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <h3>📊 Productivity Analytics</h3>
            <p>Monitor your progress with detailed analytics and completion statistics.</p>
          </motion.div>

          <motion.div
            className="feature-item"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <h3>💾 Local Storage</h3>
            <p>Your tasks are saved locally in your browser - no account required!</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default About;
