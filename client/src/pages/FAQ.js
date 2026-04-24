import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiSearch, FiMessageCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    {
      name: 'Getting Started',
      faqs: [
        { q: 'How do I create my first habit?', a: 'Getting started is incredibly simple! Click the "Start Tracking" button or navigate to the Tracker page. Then click "Add Habit" to open the creation modal. You can either type in a custom habit name, choose a color and icon, or pick from our library of preset templates like Meditation, Exercise, Reading, and more. Your habit will appear immediately and you can start tracking right away.' },
        { q: 'Do I need to create an account?', a: 'Absolutely not! HabitFlow is designed to work without any account creation, email verification, or sign-up process. All your data is stored locally in your browser using localStorage. This means you can start tracking habits instantly with zero friction. Just open the app and go.' },
        { q: 'Is HabitFlow really free?', a: 'Yes, 100% free with no hidden costs, no premium tiers, no "Pro" features locked behind a paywall, and no trial periods that expire. We believe everyone should have access to tools that help them improve their lives. HabitFlow is and always will be completely free to use.' },
        { q: 'Can I use HabitFlow on my phone?', a: 'Absolutely! HabitFlow is a fully responsive web application that works beautifully on any device — smartphones, tablets, laptops, and desktops. Simply open your mobile browser and navigate to our website. For the best experience on mobile, you can add it to your home screen for app-like access.' },
      ]
    },
    {
      name: 'Features & Tracking',
      faqs: [
        { q: 'How do streaks work?', a: 'Streaks track how many consecutive days you\'ve completed a habit. Every day you mark a habit as done, your streak increases by one. If you miss a day, the streak resets to zero. We also track your "Best Streak" — the longest streak you\'ve ever achieved — so you always have a personal record to beat. The streak counter is visible on each habit card, and you can see detailed streak stats by expanding the card.' },
        { q: 'What is the heatmap calendar?', a: 'The heatmap is a GitHub-style contribution calendar that displays your entire year of habit activity at a glance. Each cell represents one day, and completed days are colored in your habit\'s chosen color. This makes it incredibly easy to spot patterns — like which days of the week you\'re most consistent, or when you had your longest streaks. Expand any habit card to see its full heatmap.' },
        { q: 'Can I track habits for past dates?', a: 'Currently, HabitFlow focuses on tracking the current day to encourage present-moment awareness and prevent retroactive editing that can undermine the honesty of your tracking. We believe the most valuable habit tracking data is what you record in real-time, not what you remember filling in later.' },
        { q: 'How many habits can I track?', a: 'There\'s no limit! However, behavioral science research suggests that tracking 3-7 habits at a time is optimal. Starting with too many habits at once can be overwhelming and lead to burnout. We recommend starting with 2-3 core habits and adding more as those become automatic. Quality of tracking beats quantity every time.' },
        { q: 'Can I customize habit colors and icons?', a: 'Yes! When creating a habit, you can choose from 8 beautiful colors and 16 different icons. This helps you visually distinguish between different habits at a glance and makes the tracking experience more personal and enjoyable.' },
      ]
    },
    {
      name: 'Data & Privacy',
      faqs: [
        { q: 'Where is my data stored?', a: 'All your habit data is stored exclusively in your browser\'s localStorage. This means your data lives on your device and never touches any external server. It\'s as private as it gets — no cloud storage, no databases we control, and no way for us (or anyone else) to access your habit information.' },
        { q: 'What happens if I clear my browser data?', a: 'If you clear your browser\'s localStorage or cookies, your habit data will be erased. This is the trade-off for complete privacy. We recommend being careful with browser cleaning tools and potentially taking note of your important streaks. In the future, we plan to add an export/import feature so you can manually backup your data.' },
        { q: 'Can I export my habit data?', a: 'We\'re working on adding export functionality in a future update. This will allow you to download your complete habit history as a JSON or CSV file, which you can store as a backup or use for personal data analysis.' },
        { q: 'Does HabitFlow use cookies or tracking?', a: 'HabitFlow does not use any cookies, analytics trackers, or third-party scripts that monitor your behavior. We don\'t use Google Analytics, Facebook Pixel, or any similar tools. The only browser storage we use is localStorage for saving your habit data, and that data stays entirely on your device.' },
      ]
    },
    {
      name: 'Troubleshooting',
      faqs: [
        { q: 'My habits disappeared. What happened?', a: 'This usually happens when browser data has been cleared, either manually or by a cleaning tool. It can also occur if you\'re using private/incognito mode, which doesn\'t persist localStorage between sessions. Make sure you\'re using a regular browser window and haven\'t recently cleared your browsing data.' },
        { q: 'The app looks different on my phone. Is that normal?', a: 'Yes! HabitFlow uses responsive design, which means the layout adapts to different screen sizes for the best possible experience on each device. On mobile, some elements may stack vertically or display differently than on desktop. This is intentional and ensures usability on smaller screens.' },
        { q: 'Can I use HabitFlow offline?', a: 'Since HabitFlow uses localStorage, the tracking functionality works as long as the page is loaded. However, you do need an internet connection for the initial page load. We\'re exploring progressive web app (PWA) capabilities that would enable full offline support in the future.' },
      ]
    },
  ];

  const allFaqs = categories.flatMap(cat =>
    cat.faqs.map(faq => ({ ...faq, category: cat.name }))
  );

  const filteredFaqs = searchQuery
    ? allFaqs.filter(faq =>
        faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : null;

  return (
    <div className="faq-page">
      <section className="faq-hero">
        <div className="faq-hero-bg">
          <div className="faq-gradient" />
        </div>
        <div className="container">
          <AnimatedSection>
            <span className="section-badge">FAQ</span>
            <h1 className="faq-title">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="faq-subtitle">
              Everything you need to know about HabitFlow. Can't find the answer you're
              looking for? Feel free to reach out to our support team.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="faq-search">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="faq-content">
        <div className="container">
          {filteredFaqs ? (
            <div className="faq-search-results">
              <p className="search-results-count">
                {filteredFaqs.length} result{filteredFaqs.length !== 1 ? 's' : ''} found
              </p>
              {filteredFaqs.map((faq, i) => (
                <AnimatedSection key={i} delay={i * 0.05}>
                  <FAQItem
                    faq={faq}
                    isOpen={openIndex === `search-${i}`}
                    onToggle={() => setOpenIndex(openIndex === `search-${i}` ? null : `search-${i}`)}
                    badge={faq.category}
                  />
                </AnimatedSection>
              ))}
              {filteredFaqs.length === 0 && (
                <div className="no-results">
                  <p>No matching questions found. Try a different search term or browse the categories below.</p>
                  <button className="clear-search" onClick={() => setSearchQuery('')}>Clear Search</button>
                </div>
              )}
            </div>
          ) : (
            categories.map((cat, ci) => (
              <div key={ci} className="faq-category">
                <AnimatedSection>
                  <h2 className="faq-category-title">{cat.name}</h2>
                </AnimatedSection>
                {cat.faqs.map((faq, fi) => {
                  const key = `${ci}-${fi}`;
                  return (
                    <AnimatedSection key={key} delay={fi * 0.05}>
                      <FAQItem
                        faq={faq}
                        isOpen={openIndex === key}
                        onToggle={() => setOpenIndex(openIndex === key ? null : key)}
                      />
                    </AnimatedSection>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="faq-cta">
        <div className="container">
          <AnimatedSection>
            <div className="faq-cta-card glass-card">
              <FiMessageCircle className="faq-cta-icon" />
              <h2>Still Have Questions?</h2>
              <p>
                Can't find what you're looking for? Our support team is here to help.
                Reach out and we'll get back to you within 24 hours.
              </p>
              <Link to="/contact">
                <motion.button
                  className="btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Support
                </motion.button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

const FAQItem = ({ faq, isOpen, onToggle, badge }) => (
  <motion.div className={`faq-item ${isOpen ? 'open' : ''}`} layout>
    <button className="faq-question" onClick={onToggle}>
      <div className="faq-q-content">
        {badge && <span className="faq-badge">{badge}</span>}
        <span>{faq.q}</span>
      </div>
      <motion.div
        className="faq-chevron"
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <FiChevronDown />
      </motion.div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="faq-answer"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <p>{faq.a}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

export default FAQ;
