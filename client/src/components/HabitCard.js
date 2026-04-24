import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiTrash2, FiChevronDown, FiChevronUp, FiTrendingUp, FiZap, FiAward } from 'react-icons/fi';
import { useHabits } from '../context/HabitContext';
import Heatmap from './Heatmap';
import './HabitCard.css';

const HabitCard = ({ habit }) => {
  const { toggleHabit, deleteHabit, getDateStr } = useHabits();
  const [expanded, setExpanded] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const today = getDateStr(new Date());
  const isCompletedToday = habit.completedDates.includes(today);

  const handleToggle = () => {
    if (!isCompletedToday) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1000);
    }
    toggleHabit(habit.id);
  };

  const confettiParticles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * 120,
    y: (Math.random() - 0.5) * 120,
    rotation: Math.random() * 360,
    scale: 0.5 + Math.random() * 0.5,
  }));

  return (
    <motion.div
      className="habit-card"
      style={{ '--habit-color': habit.color }}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ y: -2 }}
    >
      <div className="habit-card-main">
        <div className="habit-left">
          <motion.button
            className={`habit-check ${isCompletedToday ? 'checked' : ''}`}
            onClick={handleToggle}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.85 }}
            style={{
              borderColor: isCompletedToday ? habit.color : undefined,
              backgroundColor: isCompletedToday ? habit.color : undefined,
            }}
          >
            <AnimatePresence>
              {isCompletedToday && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 180 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                >
                  <FiCheck />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showConfetti && confettiParticles.map(p => (
                <motion.div
                  key={p.id}
                  className="confetti"
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{ x: p.x, y: p.y, scale: 0, opacity: 0, rotate: p.rotation }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  style={{ backgroundColor: habit.color }}
                />
              ))}
            </AnimatePresence>
          </motion.button>

          <div className="habit-info">
            <div className="habit-name-row">
              <span className="habit-icon">{habit.icon}</span>
              <h3 className={`habit-name ${isCompletedToday ? 'completed' : ''}`}>
                {habit.name}
              </h3>
            </div>
            <div className="habit-stats-mini">
              <span className="stat-mini">
                <FiZap style={{ color: habit.color }} /> {habit.streak} day streak
              </span>
              <span className="stat-mini">
                <FiAward style={{ color: '#F59E0B' }} /> Best: {habit.bestStreak}
              </span>
            </div>
          </div>
        </div>

        <div className="habit-right">
          <div className="streak-badge" style={{ backgroundColor: `${habit.color}20`, color: habit.color }}>
            <FiTrendingUp />
            <span>{habit.streak}</span>
          </div>

          <motion.button
            className="expand-btn"
            onClick={() => setExpanded(!expanded)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {expanded ? <FiChevronUp /> : <FiChevronDown />}
          </motion.button>

          <motion.button
            className="delete-btn"
            onClick={() => deleteHabit(habit.id)}
            whileHover={{ scale: 1.1, color: '#EF4444' }}
            whileTap={{ scale: 0.9 }}
          >
            <FiTrash2 />
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            className="habit-expanded"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="habit-stats-full">
              <div className="stat-card">
                <FiZap className="stat-icon" style={{ color: habit.color }} />
                <div>
                  <span className="stat-value">{habit.streak}</span>
                  <span className="stat-label">Current Streak</span>
                </div>
              </div>
              <div className="stat-card">
                <FiAward className="stat-icon" style={{ color: '#F59E0B' }} />
                <div>
                  <span className="stat-value">{habit.bestStreak}</span>
                  <span className="stat-label">Best Streak</span>
                </div>
              </div>
              <div className="stat-card">
                <FiTrendingUp className="stat-icon" style={{ color: '#10B981' }} />
                <div>
                  <span className="stat-value">{habit.totalCompletions}</span>
                  <span className="stat-label">Total Days</span>
                </div>
              </div>
            </div>
            <Heatmap completedDates={habit.completedDates} color={habit.color} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default HabitCard;
