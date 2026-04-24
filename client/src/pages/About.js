import React from 'react';
import { motion } from 'framer-motion';
import { FiTarget, FiHeart, FiShield, FiGlobe, FiUsers, FiAward, FiCode, FiStar } from 'react-icons/fi';
import AnimatedSection from '../components/AnimatedSection';
import './About.css';

const About = () => {
  const values = [
    { icon: <FiTarget />, title: 'Simplicity First', desc: 'We believe the best tools are the ones that get out of your way. Every feature in HabitFlow exists because it directly helps you build habits — nothing more, nothing less.' },
    { icon: <FiShield />, title: 'Privacy by Design', desc: 'Your data never leaves your device. We don\'t have servers storing your habits, no analytics tracking your behavior, and no data brokers buying your information.' },
    { icon: <FiHeart />, title: 'User Wellbeing', desc: 'We design for long-term wellbeing, not engagement metrics. No dark patterns, no guilt-tripping notifications, no addictive mechanics. Just honest tools for honest growth.' },
    { icon: <FiGlobe />, title: 'Accessible to All', desc: 'HabitFlow is free and always will be. We believe everyone deserves access to tools that help them improve their lives, regardless of their financial situation.' },
  ];

  const team = [
    { name: 'Alex Rivera', role: 'Founder & CEO', bio: 'Former behavioral psychologist turned developer. Built HabitFlow after struggling with overly complex habit apps that created more stress than they solved.', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face' },
    { name: 'Priya Sharma', role: 'Lead Designer', bio: 'Award-winning UX designer with a passion for minimalism. Believes that great design should feel invisible and make complex tasks feel effortless.', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face' },
    { name: 'Marcus Chen', role: 'Head of Engineering', bio: 'Full-stack developer with 12 years of experience building high-performance web applications. Obsessed with making HabitFlow the fastest app you\'ll ever use.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face' },
    { name: 'Emma Thompson', role: 'Behavioral Science Lead', bio: 'PhD in behavioral psychology from Stanford. Ensures every feature in HabitFlow is grounded in proven habit formation science and positive psychology.', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face' },
  ];

  const milestones = [
    { year: '2022', title: 'The Spark', desc: 'Founded in a small apartment after our founder tried 47 different habit trackers and found none that just worked simply.' },
    { year: '2023', title: 'Public Launch', desc: 'Launched HabitFlow to the public. Reached 10,000 users in the first month through word-of-mouth alone.' },
    { year: '2024', title: 'Community Growth', desc: 'Crossed 50,000 active users. Featured in ProductHunt, TechCrunch, and multiple "Best Productivity Apps" lists.' },
    { year: '2025', title: 'Going Global', desc: 'Expanded to support 12 languages and launched community forums where habit builders share tips and motivation.' },
  ];

  const achievements = [
    { icon: <FiUsers />, value: '50,000+', label: 'Active Users Worldwide' },
    { icon: <FiAward />, value: '4.9/5', label: 'Average User Rating' },
    { icon: <FiCode />, value: '100%', label: 'Open Source Codebase' },
    { icon: <FiStar />, value: '#1', label: 'ProductHunt Launch' },
  ];

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-bg">
          <div className="about-gradient-1" />
          <div className="about-gradient-2" />
        </div>
        <div className="container">
          <AnimatedSection>
            <span className="section-badge">Our Story</span>
            <h1 className="about-title">
              We're on a Mission to Make<br />
              <span className="gradient-text">Habit Building Simple</span>
            </h1>
            <p className="about-intro">
              HabitFlow was born from frustration. After trying dozens of habit trackers that were either
              too complex, too expensive, or too invasive with data collection, we decided to build the tool
              we always wished existed. A simple, beautiful, private habit tracker that just works.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story Section with Image */}
      <section className="story-section">
        <div className="container">
          <div className="story-grid">
            <AnimatedSection direction="left">
              <div className="story-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
                  alt="Team working together"
                  className="story-image"
                />
                <div className="story-image-accent" />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <div className="story-content">
                <h2>The Problem We Saw</h2>
                <p>
                  Most habit tracking apps suffer from the same fatal flaw: they try to do too much.
                  They add social features, gamification, AI coaching, subscription tiers, and endless
                  customization options. The result? Apps that are more stressful to use than the habits
                  they're supposed to help you build.
                </p>
                <p>
                  We took a different approach. We asked ourselves: "What's the minimum viable tool
                  that actually helps someone build a daily habit?" The answer was surprisingly simple:
                  a way to track completion, a way to see your streak, and a beautiful visualization
                  of your consistency over time.
                </p>
                <p>
                  That's HabitFlow. Nothing more, nothing less. And thousands of users have proven
                  that simplicity isn't a limitation — it's our greatest strength.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="achievements-section">
        <div className="container">
          <div className="achievements-grid">
            {achievements.map((a, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div className="achievement-card" whileHover={{ y: -5 }}>
                  <div className="achievement-icon">{a.icon}</div>
                  <h3>{a.value}</h3>
                  <p>{a.label}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="container">
          <AnimatedSection>
            <div className="section-header">
              <span className="section-badge">Our Values</span>
              <h2 className="section-title">What We <span className="gradient-text">Stand For</span></h2>
              <p className="section-subtitle">
                These aren't just words on a page. They're the principles that guide every decision we make,
                from the features we build to the partnerships we form.
              </p>
            </div>
          </AnimatedSection>
          <div className="values-grid">
            {values.map((v, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div className="value-card glass-card" whileHover={{ y: -5 }}>
                  <div className="value-icon">{v.icon}</div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section">
        <div className="container">
          <AnimatedSection>
            <div className="section-header">
              <span className="section-badge">Our Journey</span>
              <h2 className="section-title">Milestones Along <span className="gradient-text">the Way</span></h2>
            </div>
          </AnimatedSection>
          <div className="timeline">
            {milestones.map((m, i) => (
              <AnimatedSection key={i} delay={i * 0.15} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                  <div className="timeline-content glass-card">
                    <span className="timeline-year">{m.year}</span>
                    <h3>{m.title}</h3>
                    <p>{m.desc}</p>
                  </div>
                  <div className="timeline-dot" />
                </div>
              </AnimatedSection>
            ))}
            <div className="timeline-line" />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="container">
          <AnimatedSection>
            <div className="section-header">
              <span className="section-badge">Our Team</span>
              <h2 className="section-title">Meet the <span className="gradient-text">Humans</span> Behind HabitFlow</h2>
              <p className="section-subtitle">
                We're a small, passionate team united by the belief that the right tools can help anyone
                build the life they want. Every member brings unique expertise to make HabitFlow better.
              </p>
            </div>
          </AnimatedSection>
          <div className="team-grid">
            {team.map((member, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div className="team-card glass-card" whileHover={{ y: -8 }}>
                  <div className="team-img-wrap">
                    <img src={member.img} alt={member.name} className="team-img" />
                  </div>
                  <h3>{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p className="team-bio">{member.bio}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
