import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaArrowRight, 
  FaChartLine, 
  FaUsers, 
  FaDollarSign,
  FaExternalLinkAlt,
  FaPlay
} from 'react-icons/fa';
import './CaseStudies.css';

const CaseStudies = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const caseStudies = [
    {
      id: 1,
      title: "E-commerce Store Transformation",
      category: "SEO & Web Design",
      client: "TechGear Solutions",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      beforeMetric: "2.1K",
      afterMetric: "9.2K",
      metricLabel: "Monthly Visitors",
      growth: "+340%",
      description: "Complete digital transformation including SEO optimization, website redesign, and conversion rate optimization.",
      results: [
        "340% increase in organic traffic",
        "250% boost in conversion rate",
        "180% growth in revenue",
        "95% improvement in page speed"
      ],
      duration: "6 months",
      industry: "E-commerce"
    },
    {
      id: 2,
      title: "Restaurant Chain Brand Overhaul",
      category: "Branding & Marketing",
      client: "Bella Vista Restaurants",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
      beforeMetric: "15%",
      afterMetric: "68%",
      metricLabel: "Brand Recognition",
      growth: "+353%",
      description: "Complete brand identity redesign and multi-channel marketing campaign across 12 locations.",
      results: [
        "353% increase in brand recognition",
        "220% growth in social media engagement",
        "150% boost in foot traffic",
        "85% improvement in customer retention"
      ],
      duration: "4 months",
      industry: "Food & Beverage"
    },
    {
      id: 3,
      title: "SaaS Platform Growth",
      category: "Paid Advertising",
      client: "CloudFlow Technologies",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      beforeMetric: "8.2%",
      afterMetric: "26.4%",
      metricLabel: "Conversion Rate",
      growth: "+220%",
      description: "Strategic paid advertising campaign with advanced targeting and conversion optimization.",
      results: [
        "220% increase in conversion rate",
        "180% growth in qualified leads",
        "120% boost in trial signups",
        "95% improvement in cost per acquisition"
      ],
      duration: "5 months",
      industry: "SaaS"
    },
    {
      id: 4,
      title: "Fitness App Launch",
      category: "Digital Marketing",
      client: "FitLife Mobile",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      beforeMetric: "1.2K",
      afterMetric: "6.0K",
      metricLabel: "App Downloads",
      growth: "+400%",
      description: "Complete app launch strategy with influencer partnerships and viral marketing campaigns.",
      results: [
        "400% increase in app downloads",
        "280% growth in user engagement",
        "190% boost in premium subscriptions",
        "160% improvement in user retention"
      ],
      duration: "3 months",
      industry: "Mobile App"
    },
    {
      id: 5,
      title: "Healthcare Practice Expansion",
      category: "Local SEO & Branding",
      client: "Wellness Medical Center",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      beforeMetric: "45",
      afterMetric: "180",
      metricLabel: "New Patients/Month",
      growth: "+300%",
      description: "Local SEO optimization and patient acquisition strategy for multi-location healthcare practice.",
      results: [
        "300% increase in new patients",
        "250% growth in online bookings",
        "180% boost in local search visibility",
        "120% improvement in patient reviews"
      ],
      duration: "7 months",
      industry: "Healthcare"
    },
    {
      id: 6,
      title: "Real Estate Agency Growth",
      category: "Lead Generation",
      client: "Premier Properties Group",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
      beforeMetric: "12",
      afterMetric: "48",
      metricLabel: "Monthly Leads",
      growth: "+300%",
      description: "Comprehensive lead generation strategy with CRM integration and automated follow-up systems.",
      results: [
        "300% increase in qualified leads",
        "220% growth in property inquiries",
        "160% boost in client conversions",
        "140% improvement in lead quality"
      ],
      duration: "5 months",
      industry: "Real Estate"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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

  const renderCaseStudy = (study, index) => (
    <motion.div
      key={study.id}
      className="case-study-card glass"
      variants={itemVariants}
      onHoverStart={() => setHoveredCard(study.id)}
      onHoverEnd={() => setHoveredCard(null)}
      whileHover={{ 
        y: -10,
        transition: { type: "spring", stiffness: 300 }
      }}
    >
      <div className="case-study-image">
        <img src={study.image} alt={study.title} />
        <div className="image-overlay">
          <div className="category-badge">
            {study.category}
          </div>
          <div className="growth-badge gradient-text">
            {study.growth}
          </div>
        </div>
        
        <AnimatePresence>
          {hoveredCard === study.id && (
            <motion.div
              className="hover-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="overlay-content">
                <h4>View Case Study</h4>
                <button className="view-btn">
                  <FaExternalLinkAlt />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="case-study-content">
        <div className="case-study-header">
          <h3 className="case-study-title">{study.title}</h3>
          <p className="client-name">{study.client}</p>
        </div>

        <div className="metrics-comparison">
          <div className="metric-item before">
            <div className="metric-label">Before</div>
            <div className="metric-value">{study.beforeMetric}</div>
          </div>
          <div className="metric-arrow">
            <FaArrowRight />
          </div>
          <div className="metric-item after">
            <div className="metric-label">After</div>
            <div className="metric-value gradient-text">{study.afterMetric}</div>
          </div>
        </div>

        <div className="metric-description">
          {study.metricLabel}
        </div>

        <p className="case-study-description">
          {study.description}
        </p>

        <div className="case-study-meta">
          <div className="meta-item">
            <span className="meta-label">Duration:</span>
            <span className="meta-value">{study.duration}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Industry:</span>
            <span className="meta-value">{study.industry}</span>
          </div>
        </div>

        <div className="case-study-footer">
          <button className="case-study-btn">
            View Full Results
            <FaArrowRight className="btn-icon" />
          </button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="case-studies" className="case-studies">
      <div className="container">
        <motion.div 
          className="case-studies-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            Success <span className="gradient-text">Stories</span>
          </h2>
          <p className="section-description">
            Real results from real clients. See how we've helped businesses achieve remarkable growth and success.
          </p>
        </motion.div>

        <motion.div 
          className="case-studies-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {caseStudies.map((study, index) => renderCaseStudy(study, index))}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="case-studies-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <h3>Ready to Create Your Success Story?</h3>
            <p>Join hundreds of businesses that have achieved remarkable growth with our proven strategies.</p>
            <div className="cta-buttons">
              <button className="btn btn-primary">
                <FaPlay className="btn-icon" />
                Start Your Project
              </button>
              <button className="btn btn-secondary">
                View All Case Studies
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies;
