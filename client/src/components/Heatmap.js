import React from 'react';
import { motion } from 'framer-motion';
import './Heatmap.css';

const Heatmap = ({ completedDates, color = '#3B82F6' }) => {
  const today = new Date();
  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - 364);

  const weeks = [];
  const current = new Date(startDate);
  current.setDate(current.getDate() - current.getDay());

  while (current <= today) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const dateStr = current.toISOString().split('T')[0];
      const isCompleted = completedDates.includes(dateStr);
      const isFuture = current > today;
      week.push({
        date: dateStr,
        completed: isCompleted,
        future: isFuture,
        day: new Date(current),
      });
      current.setDate(current.getDate() + 1);
    }
    weeks.push(week);
  }

  const months = [];
  let lastMonth = -1;
  weeks.forEach((week, i) => {
    const firstDay = week.find(d => !d.future);
    if (firstDay) {
      const month = firstDay.day.getMonth();
      if (month !== lastMonth) {
        months.push({ label: firstDay.day.toLocaleString('default', { month: 'short' }), index: i });
        lastMonth = month;
      }
    }
  });

  return (
    <div className="heatmap-wrapper">
      <div className="heatmap-months">
        {months.map((m, i) => (
          <span key={i} className="heatmap-month" style={{ gridColumnStart: m.index + 1 }}>
            {m.label}
          </span>
        ))}
      </div>
      <div className="heatmap-container">
        <div className="heatmap-days-label">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>
        <div className="heatmap-grid">
          {weeks.map((week, wi) => (
            <div key={wi} className="heatmap-week">
              {week.map((day, di) => (
                <motion.div
                  key={day.date}
                  className={`heatmap-cell ${day.completed ? 'completed' : ''} ${day.future ? 'future' : ''}`}
                  style={{
                    '--cell-color': color,
                    backgroundColor: day.completed ? color : undefined,
                  }}
                  whileHover={!day.future ? { scale: 1.8, zIndex: 10 } : {}}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (wi * 7 + di) * 0.001, duration: 0.2 }}
                  title={`${day.date}${day.completed ? ' - Completed' : ''}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="heatmap-legend">
        <span className="legend-label">Less</span>
        {[0, 0.25, 0.5, 0.75, 1].map((opacity, i) => (
          <div
            key={i}
            className="heatmap-cell legend-cell"
            style={{
              backgroundColor: opacity === 0 ? 'var(--glass-border)' : color,
              opacity: opacity === 0 ? 1 : opacity,
            }}
          />
        ))}
        <span className="legend-label">More</span>
      </div>
    </div>
  );
};

export default Heatmap;
