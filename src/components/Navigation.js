import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', emoji: '🏠' },
    { path: '/analytics', label: 'Analytics', emoji: '📊' },
    { path: '/about', label: 'About', emoji: 'ℹ️' },
  ];

  return (
    <nav className="navigation">
      <div className="nav-brand">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          ✅ TaskMaster
        </motion.h2>
      </div>

      <ul className="nav-links">
        {navItems.map((item, index) => (
          <motion.li
            key={item.path}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              <motion.span
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                {item.emoji}
              </motion.span>
              {item.label}
            </Link>
          </motion.li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
