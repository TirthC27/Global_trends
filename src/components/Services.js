import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaSearch, 
  FaPalette, 
  FaCode, 
  FaBullhorn,
  FaArrowRight,
  FaChartLine,
  FaUsers,
  FaRocket,
  FaGlobe
} from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaSearch />,
      title: "SEO Optimization",
      description: "Boost your search rankings with data-driven SEO strategies that drive organic traffic and increase visibility.",
      features: [
        "Keyword Research & Analysis",
        "Technical SEO Audit",
        "Content Optimization",
        "Link Building Strategy"
      ],
      metric: "300%",
      metricLabel: "Traffic Growth"
    },
    {
      icon: <FaPalette />,
      title: "Brand Design",
      description: "Create a memorable brand identity that resonates with your audience and stands out from competitors.",
      features: [
        "Logo & Visual Identity",
        "Brand Guidelines",
        "Marketing Materials",
        "Brand Strategy"
      ],
      metric: "95%",
      metricLabel: "Brand Recognition"
    },
    {
      icon: <FaCode />,
      title: "Web Development",
      description: "Build stunning, fast, and conversion-optimized websites that deliver exceptional user experiences.",
      features: [
        "Custom Web Design",
        "Mobile Optimization",
        "E-commerce Solutions",
        "Performance Optimization"
      ],
      metric: "250%",
      metricLabel: "Conversion Rate"
    },
    {
      icon: <FaBullhorn />,
      title: "Paid Advertising",
      description: "Maximize your ROI with targeted ad campaigns across Google, Facebook, and other platforms.",
      features: [
        "Google Ads Management",
        "Facebook & Instagram Ads",
        "Campaign Optimization",
        "ROI Tracking & Reporting"
      ],
      metric: "400%",
      metricLabel: "ROI Increase"
    }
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

  const renderCard = (service, index) => (
    <motion.div
      key={index}
      className="service-card glass"
      variants={itemVariants}
      whileHover={{ 
        y: -10,
        transition: { type: "spring", stiffness: 300 }
      }}
    >
      <div className="service-header">
        <div className="service-icon">
          {service.icon}
        </div>
        <div className="service-metric">
          <div className="metric-value gradient-text">
            {service.metric}
          </div>
          <div className="metric-label">
            {service.metricLabel}
          </div>
        </div>
      </div>
      
      <div className="service-content">
        <h3 className="service-title">{service.title}</h3>
        <p className="service-description">{service.description}</p>
        
        <div className="service-features">
          {service.features.map((feature, featureIndex) => (
            <div key={featureIndex} className="feature-item">
              <div className="feature-dot"></div>
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="service-footer">
        <button className="service-btn">
          Learn More
          <FaArrowRight className="btn-icon" />
        </button>
      </div>
    </motion.div>
  );

  return (
    <section id="services" className="services">
      <div className="container">
        <motion.div 
          className="services-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="section-description">
            We offer comprehensive digital marketing solutions to help your business grow and succeed online.
          </p>
        </motion.div>

        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => renderCard(service, index))}
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          className="services-stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="stats-grid">
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="stat-icon">
                <FaChartLine />
              </div>
              <div className="stat-number gradient-text">500+</div>
              <div className="stat-label">Projects Completed</div>
            </motion.div>
            
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="stat-icon">
                <FaUsers />
              </div>
              <div className="stat-number gradient-text">98%</div>
              <div className="stat-label">Client Satisfaction</div>
            </motion.div>
            
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="stat-icon">
                <FaRocket />
              </div>
              <div className="stat-number gradient-text">300%</div>
              <div className="stat-label">Average Growth</div>
            </motion.div>
            
            <motion.div 
              className="stat-item"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="stat-icon">
                <FaGlobe />
              </div>
              <div className="stat-number gradient-text">25+</div>
              <div className="stat-label">Countries Served</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
