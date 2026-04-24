import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck, FiTrendingUp, FiZap, FiShield, FiSmartphone, FiBarChart2, FiStar, FiUsers, FiClock, FiTarget, FiArrowRight, FiPlay } from 'react-icons/fi';
import AnimatedSection from '../components/AnimatedSection';
import './Home.css';

const Home = () => {
  const features = [
    { icon: <FiCheck />, title: 'Simple Habit Tracking', desc: 'Add habits in seconds. Mark them complete with a single tap. No complex setup or overwhelming options. Just pure, focused tracking that keeps you on course every single day.', color: '#3B82F6' },
    { icon: <FiTrendingUp />, title: 'Streak Tracking', desc: 'Watch your streaks grow day by day. Our intelligent streak system tracks consecutive completions and celebrates your consistency with satisfying visual milestones.', color: '#10B981' },
    { icon: <FiBarChart2 />, title: 'GitHub-Style Heatmap', desc: 'Visualize your entire year of progress with a beautiful contribution-style heatmap. Spot patterns, identify weak days, and get motivated by your growing green grid.', color: '#8B5CF6' },
    { icon: <FiShield />, title: 'Privacy First', desc: 'All your data stays on your device using localStorage. No accounts required, no tracking, no data harvesting. Your habits are your business and nobody else\'s.', color: '#F59E0B' },
    { icon: <FiSmartphone />, title: 'Works Everywhere', desc: 'Fully responsive design that looks beautiful on any device. Use it on your phone during your morning routine, your tablet at lunch, or your laptop at work.', color: '#EF4444' },
    { icon: <FiZap />, title: 'Lightning Fast', desc: 'No app download, no installation, no waiting. Open your browser and start tracking immediately. Everything runs locally so it\'s blazing fast with zero latency.', color: '#06B6D4' },
  ];

  const stats = [
    { value: '50K+', label: 'Active Users', icon: <FiUsers /> },
    { value: '2M+', label: 'Habits Tracked', icon: <FiTarget /> },
    { value: '365', label: 'Days of Streaks', icon: <FiZap /> },
    { value: '99.9%', label: 'Uptime', icon: <FiClock /> },
  ];

  const testimonials = [
    { name: 'Sarah Chen', role: 'Product Designer', text: 'HabitFlow completely transformed my morning routine. I\'ve maintained a 90-day meditation streak that I never thought possible. The heatmap view is incredibly motivating!', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
    { name: 'James Wilson', role: 'Software Engineer', text: 'As a developer, I appreciate the simplicity and the GitHub-style heatmap. It speaks my language. I track my coding practice, reading, and exercise all in one beautiful interface.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Maria Rodriguez', role: 'Fitness Coach', text: 'I recommend HabitFlow to all my clients. The streak tracking creates healthy accountability without the pressure. It\'s simple enough for anyone to use from day one.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'David Park', role: 'Student', text: 'Finally a habit tracker that doesn\'t require a PhD to use! I track my study sessions, water intake, and sleep schedule. My GPA has improved significantly since I started.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
  ];

  const steps = [
    { num: '01', title: 'Create Your Habits', desc: 'Choose from popular habit templates or create your own custom habits. Set your icon and color to make it personal and visually distinct.', img: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=500&h=350&fit=crop' },
    { num: '02', title: 'Track Daily', desc: 'Each day, simply check off completed habits with a satisfying tap. The confetti animation celebrates every small win on your journey.', img: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=500&h=350&fit=crop' },
    { num: '03', title: 'Build Streaks', desc: 'Consistency compounds. Watch your streaks grow, review your heatmaps, and celebrate your progress as you transform your daily routine.', img: 'https://images.unsplash.com/photo-1552581234-26160f608093?w=500&h=350&fit=crop' },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient-1" />
          <div className="hero-gradient-2" />
          <div className="hero-grid-pattern" />
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="floating-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${4 + Math.random() * 8}px`,
                height: `${4 + Math.random() * 8}px`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="hero-content">
          <AnimatedSection>
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <FiZap /> #1 Free Habit Tracker
            </motion.div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h1 className="hero-title">
              Build Better Habits,
              <br />
              <span className="gradient-text">One Day at a Time</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="hero-subtitle">
              The minimalist habit tracker that helps you build consistency without the complexity.
              Track your habits, visualize your progress with beautiful heatmaps, and maintain
              powerful streaks that keep you motivated. No downloads, no accounts, no friction.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="hero-actions">
              <Link to="/tracker">
                <motion.button
                  className="btn-primary btn-lg"
                  whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Tracking Free <FiArrowRight />
                </motion.button>
              </Link>
              <motion.button
                className="btn-secondary btn-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiPlay /> Watch Demo
              </motion.button>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <div className="hero-social-proof">
              <div className="avatar-stack">
                {['photo-1494790108377-be9c29b29330', 'photo-1507003211169-0a1dd7228f2d', 'photo-1438761681033-6461ffad8d80', 'photo-1472099645785-5658abf4ff4e'].map((id, i) => (
                  <img
                    key={i}
                    src={`https://images.unsplash.com/${id}?w=40&h=40&fit=crop&crop=face`}
                    alt="User"
                    className="avatar-img"
                    style={{ zIndex: 4 - i }}
                  />
                ))}
              </div>
              <div className="social-proof-text">
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar key={i} className="star-icon" />
                  ))}
                </div>
                <span>Loved by 50,000+ habit builders</span>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.5}>
            <div className="hero-image-container">
              <motion.div
                className="hero-image-wrapper"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <div className="hero-browser-frame">
                  <div className="browser-dots">
                    <span /><span /><span />
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1200&h=700&fit=crop"
                    alt="HabitFlow Dashboard"
                    className="hero-screenshot"
                  />
                </div>
                <div className="hero-image-glow" />
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div
                  className="stat-item"
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="stat-icon-wrap">{stat.icon}</div>
                  <h3 className="stat-number">{stat.value}</h3>
                  <p className="stat-text">{stat.label}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="container">
          <AnimatedSection>
            <div className="section-header">
              <span className="section-badge">Features</span>
              <h2 className="section-title">Everything You Need to Build <span className="gradient-text">Lasting Habits</span></h2>
              <p className="section-subtitle">
                We stripped away everything unnecessary and kept only what actually helps you build habits.
                No bloated features, no subscription traps, no complexity. Just powerful simplicity that works.
              </p>
            </div>
          </AnimatedSection>

          <div className="features-grid">
            {features.map((feature, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div
                  className="feature-card glass-card"
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="feature-icon" style={{ color: feature.color, backgroundColor: `${feature.color}15` }}>
                    {feature.icon}
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-desc">{feature.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-section">
        <div className="container">
          <AnimatedSection>
            <div className="section-header">
              <span className="section-badge">How It Works</span>
              <h2 className="section-title">Three Simple Steps to <span className="gradient-text">Transform Your Routine</span></h2>
              <p className="section-subtitle">
                Getting started takes less than 30 seconds. No account creation, no email verification,
                no onboarding flows. Just open the app and start building the habits that matter to you.
              </p>
            </div>
          </AnimatedSection>

          <div className="steps-container">
            {steps.map((step, i) => (
              <AnimatedSection key={i} delay={i * 0.15} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className={`step-row ${i % 2 === 1 ? 'reverse' : ''}`}>
                  <div className="step-content">
                    <span className="step-number">{step.num}</span>
                    <h3 className="step-title">{step.title}</h3>
                    <p className="step-desc">{step.desc}</p>
                    <Link to="/tracker" className="step-link">
                      Get Started <FiArrowRight />
                    </Link>
                  </div>
                  <div className="step-image-wrap">
                    <motion.img
                      src={step.img}
                      alt={step.title}
                      className="step-image"
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.3 }}
                    />
                    <div className="step-image-decoration" />
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <AnimatedSection>
            <div className="section-header">
              <span className="section-badge">Testimonials</span>
              <h2 className="section-title">Trusted by <span className="gradient-text">Thousands</span> of Habit Builders</h2>
              <p className="section-subtitle">
                Don't just take our word for it. Here's what real users say about how HabitFlow
                has helped them build lasting habits and transform their daily routines.
              </p>
            </div>
          </AnimatedSection>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div
                  className="testimonial-card glass-card"
                  whileHover={{ y: -5 }}
                >
                  <div className="testimonial-stars">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <FiStar key={j} className="star-filled" />
                    ))}
                  </div>
                  <p className="testimonial-text">"{t.text}"</p>
                  <div className="testimonial-author">
                    <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                    <div>
                      <h4 className="testimonial-name">{t.name}</h4>
                      <span className="testimonial-role">{t.role}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <AnimatedSection>
            <div className="cta-card">
              <div className="cta-glow" />
              <h2 className="cta-title">Ready to Build Better Habits?</h2>
              <p className="cta-text">
                Join thousands of people who have transformed their daily routines with HabitFlow.
                It's free, it's private, and it works. Start your journey today.
              </p>
              <Link to="/tracker">
                <motion.button
                  className="btn-primary btn-lg"
                  whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Tracking Now <FiArrowRight />
                </motion.button>
              </Link>
              <p className="cta-note">No signup required. 100% free forever.</p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;
