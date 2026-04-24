import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiVideo, FiDownload, FiExternalLink, FiHeadphones, FiFileText, FiArrowRight } from 'react-icons/fi';
import AnimatedSection from '../components/AnimatedSection';
import './Resources.css';

const Resources = () => {
  const articles = [
    {
      title: 'The Science of Habit Formation: Why Streaks Work',
      desc: 'Dive deep into the neuroscience behind habit loops, dopamine reinforcement, and why visual streak tracking is one of the most effective tools for behavior change. Based on research from MIT and Stanford.',
      category: 'Science',
      readTime: '8 min read',
      img: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=500&h=300&fit=crop',
    },
    {
      title: 'How to Start Small: The 2-Minute Rule for New Habits',
      desc: 'James Clear\'s famous 2-minute rule states that any new habit should take less than 2 minutes to do. Learn how to apply this principle effectively and scale up gradually without overwhelming yourself.',
      category: 'Strategy',
      readTime: '5 min read',
      img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&h=300&fit=crop',
    },
    {
      title: 'Building a Morning Routine That Actually Sticks',
      desc: 'Morning routines are the cornerstone of productive days. This comprehensive guide walks you through creating a realistic morning routine using habit stacking, environment design, and implementation intentions.',
      category: 'Guide',
      readTime: '10 min read',
      img: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=500&h=300&fit=crop',
    },
    {
      title: 'The Power of Environment Design for Habit Success',
      desc: 'Your environment is the invisible hand that shapes your behavior. Learn how to redesign your physical and digital spaces to make good habits effortless and bad habits nearly impossible.',
      category: 'Psychology',
      readTime: '7 min read',
      img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=300&fit=crop',
    },
    {
      title: 'Recovery from Broken Streaks: A Mental Health Perspective',
      desc: 'Missing a day doesn\'t erase your progress. Learn healthy ways to handle broken streaks, avoid the "what the hell" effect, and rebuild momentum without guilt or shame. Your streak doesn\'t define your worth.',
      category: 'Wellness',
      readTime: '6 min read',
      img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=300&fit=crop',
    },
    {
      title: 'Habit Tracking for Teams: Building Group Accountability',
      desc: 'Explore how teams and families can use habit tracking together to build collective accountability. Includes strategies for group challenges, shared goals, and supportive habit ecosystems.',
      category: 'Community',
      readTime: '7 min read',
      img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=300&fit=crop',
    },
  ];

  const books = [
    { title: 'Atomic Habits', author: 'James Clear', desc: 'The definitive guide to building good habits and breaking bad ones. Clear\'s framework of cue, craving, response, and reward is the gold standard in habit science.', img: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=200&h=280&fit=crop' },
    { title: 'The Power of Habit', author: 'Charles Duhigg', desc: 'A fascinating exploration of how habits work in individuals, organizations, and societies. Duhigg\'s habit loop model is essential reading for anyone serious about behavior change.', img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200&h=280&fit=crop' },
    { title: 'Tiny Habits', author: 'BJ Fogg', desc: 'Stanford professor BJ Fogg\'s revolutionary approach to behavior change focuses on starting absurdly small. The Tiny Habits method is perfect for people who\'ve failed at habit building before.', img: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=200&h=280&fit=crop' },
    { title: 'Deep Work', author: 'Cal Newport', desc: 'While not specifically about habits, Newport\'s work on focused concentration complements habit tracking perfectly. Build the habit of deep work and watch your productivity soar.', img: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=200&h=280&fit=crop' },
  ];

  const tools = [
    { icon: <FiFileText />, title: 'Habit Tracking Template', desc: 'A printable PDF template for analog habit tracking. Perfect as a backup or for those who prefer pen and paper alongside digital tracking.', type: 'PDF Template' },
    { icon: <FiVideo />, title: 'Video: Building Your First Streak', desc: 'A 15-minute walkthrough video showing how to set up your habits in HabitFlow and build your first 30-day streak with proven strategies.', type: 'Video Tutorial' },
    { icon: <FiHeadphones />, title: 'Podcast: Habit Builders Weekly', desc: 'Our weekly podcast featuring interviews with habit researchers, productivity experts, and everyday people who\'ve transformed their lives through consistent habits.', type: 'Podcast' },
    { icon: <FiDownload />, title: '30-Day Habit Challenge Guide', desc: 'A comprehensive guide with daily prompts, reflection exercises, and motivation tips to help you complete your first 30-day habit streak.', type: 'Downloadable Guide' },
  ];

  return (
    <div className="resources-page">
      {/* Hero */}
      <section className="resources-hero">
        <div className="resources-hero-bg">
          <div className="resources-gradient" />
        </div>
        <div className="container">
          <AnimatedSection>
            <span className="section-badge">Resources</span>
            <h1 className="resources-title">
              Learn, Grow, and <span className="gradient-text">Build Better Habits</span>
            </h1>
            <p className="resources-subtitle">
              Curated articles, recommended reading, and free tools to help you understand
              the science of habits and become the best version of yourself.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="articles-section">
        <div className="container">
          <AnimatedSection>
            <div className="section-header-left">
              <h2 className="section-title">Featured <span className="gradient-text">Articles</span></h2>
              <p className="section-subtitle-left">In-depth guides and research-backed insights on habit formation and behavior change.</p>
            </div>
          </AnimatedSection>

          <div className="articles-grid">
            {articles.map((article, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div
                  className="article-card"
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="article-img-wrap">
                    <img src={article.img} alt={article.title} className="article-img" />
                    <span className="article-category">{article.category}</span>
                  </div>
                  <div className="article-content">
                    <span className="article-meta">{article.readTime}</span>
                    <h3 className="article-title">{article.title}</h3>
                    <p className="article-desc">{article.desc}</p>
                    <span className="article-link">
                      Read More <FiArrowRight />
                    </span>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Books */}
      <section className="books-section">
        <div className="container">
          <AnimatedSection>
            <div className="section-header-left">
              <h2 className="section-title">Recommended <span className="gradient-text">Reading</span></h2>
              <p className="section-subtitle-left">Essential books that will transform how you think about habits, productivity, and personal growth.</p>
            </div>
          </AnimatedSection>

          <div className="books-grid">
            {books.map((book, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div className="book-card glass-card" whileHover={{ y: -5 }}>
                  <div className="book-cover-wrap">
                    <img src={book.img} alt={book.title} className="book-cover" />
                  </div>
                  <div className="book-info">
                    <h3>{book.title}</h3>
                    <span className="book-author">by {book.author}</span>
                    <p>{book.desc}</p>
                    <motion.button className="book-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <FiExternalLink /> Learn More
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Downloads */}
      <section className="tools-section">
        <div className="container">
          <AnimatedSection>
            <div className="section-header-left">
              <h2 className="section-title">Free <span className="gradient-text">Tools & Downloads</span></h2>
              <p className="section-subtitle-left">Complementary resources to support your habit building journey.</p>
            </div>
          </AnimatedSection>

          <div className="tools-grid">
            {tools.map((tool, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div className="tool-card glass-card" whileHover={{ y: -5 }}>
                  <div className="tool-icon">{tool.icon}</div>
                  <div className="tool-info">
                    <span className="tool-type">{tool.type}</span>
                    <h3>{tool.title}</h3>
                    <p>{tool.desc}</p>
                  </div>
                  <motion.button className="tool-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <FiDownload />
                  </motion.button>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="resources-newsletter">
        <div className="container">
          <AnimatedSection>
            <div className="newsletter-card glass-card">
              <div className="newsletter-content">
                <FiBookOpen className="newsletter-icon" />
                <h2>Stay Updated</h2>
                <p>Get weekly habit building tips, new articles, and exclusive resources delivered straight to your inbox. Join 15,000+ subscribers.</p>
                <div className="newsletter-form-large">
                  <input type="email" placeholder="Enter your email address" className="newsletter-input-large" />
                  <motion.button className="btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    Subscribe
                  </motion.button>
                </div>
                <span className="newsletter-note">No spam. Unsubscribe anytime.</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Resources;
