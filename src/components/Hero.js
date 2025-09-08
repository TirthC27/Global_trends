import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaChartLine, FaRocket, FaUsers, FaGlobe } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const [email, setEmail] = useState('');
  const [isEmailSubmitted, setIsEmailSubmitted] = useState(false);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsEmailSubmitted(true);
      // Here you would typically send the email to your backend
      console.log('Email submitted:', email);
      setTimeout(() => {
        setIsEmailSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  const stats = [
    { icon: <FaChartLine />, number: "500+", label: "Businesses Helped" },
    { icon: <FaRocket />, number: "300%", label: "Average Growth" },
    { icon: <FaUsers />, number: "50+", label: "Team Members" },
    { icon: <FaGlobe />, number: "25+", label: "Countries" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Content */}
          <div className="hero-text">
            <motion.h1 
              className="hero-title"
              variants={itemVariants}
            >
              Helping Small Businesses{' '}
              <span className="gradient-text">Grow Online</span>
            </motion.h1>
            
            <motion.p 
              className="hero-subtitle"
              variants={itemVariants}
            >
              SEO | Branding | Web Design | Paid Ads
            </motion.p>
            
            <motion.p 
              className="hero-description"
              variants={itemVariants}
            >
              Transform your business with data-driven marketing strategies. 
              We help small businesses scale from startup to success with 
              proven digital marketing solutions.
            </motion.p>

            <motion.div 
              className="hero-cta"
              variants={itemVariants}
            >
              <button className="btn btn-primary hero-btn">
                Get Free Audit
                <FaArrowRight className="btn-icon" />
              </button>
            </motion.div>

            {/* Email Capture */}
            <motion.form 
              className="email-capture"
              onSubmit={handleEmailSubmit}
              variants={itemVariants}
            >
              <div className="email-input-group">
                <input
                  type="email"
                  placeholder="Enter your email for free consultation"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="email-input"
                  required
                />
                <button 
                  type="submit" 
                  className="btn btn-primary email-btn"
                  disabled={isEmailSubmitted}
                >
                  {isEmailSubmitted ? 'Submitted!' : 'Get Started'}
                </button>
              </div>
              {isEmailSubmitted && (
                <motion.p 
                  className="success-message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Thank you! We'll be in touch soon.
                </motion.p>
              )}
            </motion.form>
          </div>

          {/* Visual Element */}
          <motion.div 
            className="hero-visual"
            variants={itemVariants}
          >
            <div className="growth-chart">
              <div className="chart-container">
                <div className="chart-line">
                  <motion.div 
                    className="chart-point"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                  />
                  <motion.div 
                    className="chart-point"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                  />
                  <motion.div 
                    className="chart-point"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.4, duration: 0.5 }}
                  />
                  <motion.div 
                    className="chart-point"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.6, duration: 0.5 }}
                  />
                </div>
                <div className="chart-glow"></div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          className="hero-stats"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              className="stat-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="stat-icon">
                {stat.icon}
              </div>
              <div className="stat-number gradient-text">
                {stat.number}
              </div>
              <div className="stat-label">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Partner Logos */}
        <motion.div 
          className="partner-logos"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <p className="partner-text">Trusted by leading brands</p>
          <div className="logos-grid">
            {['Google', 'Facebook', 'Shopify', 'HubSpot', 'Mailchimp'].map((logo, index) => (
              <motion.div 
                key={logo}
                className="logo-item"
                initial={{ opacity: 0.3 }}
                whileHover={{ opacity: 1, scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                {logo}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;


