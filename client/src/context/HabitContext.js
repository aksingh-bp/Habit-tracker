import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';

const HabitContext = createContext();

const getDateStr = (date) => {
  const d = new Date(date);
  return d.toISOString().split('T')[0];
};

const calculateStreak = (completedDates) => {
  let streak = 0;
  const today = new Date();
  const checkDate = new Date(today);
  while (true) {
    const dateStr = getDateStr(checkDate);
    if (completedDates.includes(dateStr)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
};

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('habitTracker_habits');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('habitTracker_habits', JSON.stringify(habits));
  }, [habits]);

  const addHabit = useCallback((habit) => {
    const newHabit = {
      id: Date.now().toString(),
      name: habit.name,
      icon: habit.icon || '🎯',
      color: habit.color || '#3B82F6',
      completedDates: [],
      createdAt: new Date().toISOString(),
      streak: 0,
      bestStreak: 0,
      totalCompletions: 0
    };
    setHabits(prev => [newHabit, ...prev]);
  }, []);

  const toggleHabit = useCallback((habitId, date) => {
    const dateStr = getDateStr(date || new Date());
    setHabits(prev => prev.map(h => {
      if (h.id !== habitId) return h;
      const completed = [...h.completedDates];
      const idx = completed.indexOf(dateStr);
      if (idx > -1) {
        completed.splice(idx, 1);
      } else {
        completed.push(dateStr);
      }
      const streak = calculateStreak(completed);
      return {
        ...h,
        completedDates: completed,
        streak,
        bestStreak: Math.max(h.bestStreak, streak),
        totalCompletions: completed.length
      };
    }));
  }, []);

  const deleteHabit = useCallback((habitId) => {
    setHabits(prev => prev.filter(h => h.id !== habitId));
  }, []);

  const getTodayProgress = useCallback(() => {
    const today = getDateStr(new Date());
    const completed = habits.filter(h => h.completedDates.includes(today)).length;
    return { completed, total: habits.length, percentage: habits.length ? Math.round((completed / habits.length) * 100) : 0 };
  }, [habits]);

  return (
    <HabitContext.Provider value={{ habits, addHabit, toggleHabit, deleteHabit, getTodayProgress, getDateStr }}>
      {children}
    </HabitContext.Provider>
  );
};

export const useHabits = () => useContext(HabitContext);
