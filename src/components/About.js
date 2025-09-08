import React from 'react';
import { motion } from 'framer-motion';
import { FaRocket, FaUsers, FaAward, FaGlobe, FaLightbulb, FaHandshake } from 'react-icons/fa';
import './About.css';

const About = () => {
  const timeline = [
    {
      year: "2017",
      title: "Company Founded",
      description: "Started with a vision to help small businesses succeed online"
    },
    {
      year: "2019",
      title: "First 100 Clients",
      description: "Reached our first milestone of 100 successful client projects"
    },
    {
      year: "2021",
      title: "Team Expansion",
      description: "Grew our team to 25+ marketing specialists and developers"
    },
    {
      year: "2023",
      title: "Global Reach",
      description: "Now serving clients in 25+ countries worldwide"
    }
  ];

  const values = [
    {
      icon: <FaLightbulb />,
      title: "Innovation",
      description: "We stay ahead of the curve with cutting-edge marketing strategies and technologies."
    },
    {
      icon: <FaHandshake />,
      title: "Partnership",
      description: "We work as an extension of your team, not just a vendor."
    },
    {
      icon: <FaAward />,
      title: "Excellence",
      description: "We deliver exceptional results through attention to detail and quality."
    },
    {
      icon: <FaUsers />,
      title: "Transparency",
      description: "Clear communication and honest reporting on all our marketing efforts."
    }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      description: "10+ years in digital marketing"
    },
    {
      name: "Michael Chen",
      role: "Head of SEO",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      description: "Expert in technical SEO"
    },
    {
      name: "Emily Rodriguez",
      role: "Creative Director",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      description: "Award-winning designer"
    },
    {
      name: "David Kim",
      role: "Paid Ads Specialist",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      description: "ROI optimization expert"
    }
  ];

  const stats = [
    { number: "500+", label: "Projects Completed" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "300%", label: "Average Growth" },
    { number: "25+", label: "Team Members" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div 
          className="about-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            About <span className="gradient-text">Global Trend</span>
          </h2>
          <p className="section-description">
            We're a team of passionate marketers, designers, and developers dedicated to helping businesses grow online.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <motion.div 
          className="mission-vision"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="mission-card" variants={itemVariants}>
            <div className="card-icon">
              <FaRocket />
            </div>
            <h3>Our Mission</h3>
            <p>
              To empower small and medium businesses with the digital marketing tools and strategies 
              they need to compete and thrive in the modern marketplace.
            </p>
          </motion.div>

          <motion.div className="vision-card" variants={itemVariants}>
            <div className="card-icon">
              <FaGlobe />
            </div>
            <h3>Our Vision</h3>
            <p>
              To become the leading digital marketing agency that transforms businesses worldwide, 
              creating a more connected and successful global economy.
            </p>
          </motion.div>
        </motion.div>

        {/* Timeline */}
        <motion.div 
          className="timeline-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="timeline-title">Our Journey</h3>
          <div className="timeline">
            {timeline.map((item, index) => (
              <motion.div 
                key={index}
                className="timeline-item"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-content">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values */}
        <motion.div 
          className="values-section"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3 className="values-title">Our Values</h3>
          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div 
                key={index}
                className="value-card"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="value-icon">
                  {value.icon}
                </div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team */}
        <motion.div 
          className="team-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="team-title">Meet Our Team</h3>
          <div className="team-grid">
            {team.map((member, index) => (
              <motion.div 
                key={index}
                className="team-member"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                  <div className="member-overlay">
                    <div className="member-social">
                      <span>LinkedIn</span>
                    </div>
                  </div>
                </div>
                <div className="member-info">
                  <h4>{member.name}</h4>
                  <p className="member-role">{member.role}</p>
                  <p className="member-description">{member.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div 
          className="about-stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-item"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="stat-number gradient-text">
                  {stat.number}
                </div>
                <div className="stat-label">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;


