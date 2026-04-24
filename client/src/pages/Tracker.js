import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiX, FiTarget, FiTrendingUp, FiAward, FiActivity } from 'react-icons/fi';
import { useHabits } from '../context/HabitContext';
import HabitCard from '../components/HabitCard';
import AnimatedSection from '../components/AnimatedSection';
import './Tracker.css';

const habitPresets = [
  { name: 'Meditation', icon: '🧘', color: '#8B5CF6' },
  { name: 'Exercise', icon: '💪', color: '#EF4444' },
  { name: 'Reading', icon: '📚', color: '#F59E0B' },
  { name: 'Water Intake', icon: '💧', color: '#06B6D4' },
  { name: 'Journaling', icon: '✍️', color: '#10B981' },
  { name: 'Sleep 8hrs', icon: '😴', color: '#6366F1' },
  { name: 'No Sugar', icon: '🍬', color: '#EC4899' },
  { name: 'Walk 10K Steps', icon: '🚶', color: '#14B8A6' },
  { name: 'Learn Something', icon: '🧠', color: '#F97316' },
  { name: 'Gratitude', icon: '🙏', color: '#A855F7' },
  { name: 'Healthy Eating', icon: '🥗', color: '#22C55E' },
  { name: 'No Phone Before Bed', icon: '📵', color: '#64748B' },
];

const Tracker = () => {
  const { habits, addHabit, getTodayProgress } = useHabits();
  const [showModal, setShowModal] = useState(false);
  const [newHabit, setNewHabit] = useState({ name: '', icon: '🎯', color: '#3B82F6' });
  const progress = getTodayProgress();

  const handleAddHabit = (e) => {
    e.preventDefault();
    if (!newHabit.name.trim()) return;
    addHabit(newHabit);
    setNewHabit({ name: '', icon: '🎯', color: '#3B82F6' });
    setShowModal(false);
  };

  const handlePresetClick = (preset) => {
    addHabit(preset);
    setShowModal(false);
  };

  const colors = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#06B6D4', '#F97316'];

  return (
    <div className="tracker-page">
      <div className="tracker-container">
        <AnimatedSection>
          <div className="tracker-header">
            <div>
              <h1 className="tracker-title">Your Habits</h1>
              <p className="tracker-subtitle">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <motion.button
              className="add-habit-btn"
              onClick={() => setShowModal(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiPlus /> Add Habit
            </motion.button>
          </div>
        </AnimatedSection>

        {/* Progress Overview */}
        {habits.length > 0 && (
          <AnimatedSection delay={0.1}>
            <div className="progress-overview">
              <div className="progress-main">
                <div className="progress-ring-container">
                  <svg className="progress-ring" viewBox="0 0 120 120">
                    <circle className="progress-ring-bg" cx="60" cy="60" r="50" />
                    <motion.circle
                      className="progress-ring-fill"
                      cx="60" cy="60" r="50"
                      initial={{ strokeDashoffset: 314 }}
                      animate={{ strokeDashoffset: 314 - (314 * progress.percentage) / 100 }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </svg>
                  <div className="progress-ring-text">
                    <span className="progress-percentage">{progress.percentage}%</span>
                    <span className="progress-label">Complete</span>
                  </div>
                </div>
                <div className="progress-info">
                  <h3>Today's Progress</h3>
                  <p>{progress.completed} of {progress.total} habits completed</p>
                  {progress.percentage === 100 && (
                    <motion.div
                      className="all-done-badge"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      🎉 All done for today!
                    </motion.div>
                  )}
                </div>
              </div>
              <div className="progress-stats">
                <div className="progress-stat">
                  <FiTarget className="ps-icon" />
                  <div>
                    <span className="ps-value">{habits.length}</span>
                    <span className="ps-label">Total Habits</span>
                  </div>
                </div>
                <div className="progress-stat">
                  <FiTrendingUp className="ps-icon" />
                  <div>
                    <span className="ps-value">{Math.max(...habits.map(h => h.streak), 0)}</span>
                    <span className="ps-label">Best Active Streak</span>
                  </div>
                </div>
                <div className="progress-stat">
                  <FiAward className="ps-icon" />
                  <div>
                    <span className="ps-value">{Math.max(...habits.map(h => h.bestStreak), 0)}</span>
                    <span className="ps-label">All-Time Best</span>
                  </div>
                </div>
                <div className="progress-stat">
                  <FiActivity className="ps-icon" />
                  <div>
                    <span className="ps-value">{habits.reduce((sum, h) => sum + h.totalCompletions, 0)}</span>
                    <span className="ps-label">Total Completions</span>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        )}

        {/* Habit List */}
        <div className="habits-list">
          <AnimatePresence>
            {habits.map((habit, i) => (
              <HabitCard key={habit.id} habit={habit} />
            ))}
          </AnimatePresence>

          {habits.length === 0 && (
            <AnimatedSection>
              <div className="empty-state">
                <motion.div
                  className="empty-icon"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🎯
                </motion.div>
                <h3>No habits yet</h3>
                <p>Start building better habits today. Click "Add Habit" to create your first one!</p>
                <motion.button
                  className="add-habit-btn"
                  onClick={() => setShowModal(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiPlus /> Create Your First Habit
                </motion.button>
              </div>
            </AnimatedSection>
          )}
        </div>
      </div>

      {/* Add Habit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              className="modal-content"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="modal-header">
                <h2>Add New Habit</h2>
                <motion.button
                  className="modal-close"
                  onClick={() => setShowModal(false)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FiX />
                </motion.button>
              </div>

              <form onSubmit={handleAddHabit} className="modal-form">
                <div className="form-group">
                  <label>Habit Name</label>
                  <input
                    type="text"
                    value={newHabit.name}
                    onChange={e => setNewHabit({ ...newHabit, name: e.target.value })}
                    placeholder="e.g., Morning Meditation"
                    autoFocus
                  />
                </div>

                <div className="form-group">
                  <label>Choose Color</label>
                  <div className="color-picker">
                    {colors.map(color => (
                      <motion.button
                        key={color}
                        type="button"
                        className={`color-option ${newHabit.color === color ? 'selected' : ''}`}
                        style={{ backgroundColor: color }}
                        onClick={() => setNewHabit({ ...newHabit, color })}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      />
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Choose Icon</label>
                  <div className="icon-picker">
                    {['🎯', '💪', '🧘', '📚', '💧', '✍️', '😴', '🚶', '🧠', '🙏', '🥗', '🏃', '🎨', '🎵', '💰', '🌱'].map(icon => (
                      <motion.button
                        key={icon}
                        type="button"
                        className={`icon-option ${newHabit.icon === icon ? 'selected' : ''}`}
                        onClick={() => setNewHabit({ ...newHabit, icon })}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        {icon}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <motion.button
                  type="submit"
                  className="btn-primary modal-submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Create Habit
                </motion.button>
              </form>

              <div className="presets-section">
                <h3>Quick Add from Templates</h3>
                <div className="presets-grid">
                  {habitPresets.map((preset, i) => (
                    <motion.button
                      key={i}
                      className="preset-btn"
                      onClick={() => handlePresetClick(preset)}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      style={{ borderColor: `${preset.color}40` }}
                    >
                      <span>{preset.icon}</span>
                      <span>{preset.name}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tracker;
