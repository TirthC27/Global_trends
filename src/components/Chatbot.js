import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaRobot, 
  FaTimes, 
  FaPaperPlane, 
  FaUser, 
  FaChevronDown,
  FaCheck
} from 'react-icons/fa';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [email, setEmail] = useState('');
  const [showEmailCapture, setShowEmailCapture] = useState(false);
  const [isEmailSubmitted, setIsEmailSubmitted] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Show initial greeting after a short delay
      setTimeout(() => {
        addMessage('bot', '👋 Hi! I\'m TrendBot.\n\nI can help with SEO, Paid Ads, Branding, or Website Design.\n\nWhat would you like to explore?');
      }, 500);
    }
  }, [isOpen]);

  const addMessage = (sender, text, options = []) => {
    const newMessage = {
      id: Date.now(),
      sender,
      text,
      options,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleQuickReply = (option) => {
    addMessage('user', option);
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      handleBotResponse(option);
    }, 1000);
  };

  const handleBotResponse = (userMessage) => {
    const responses = {
      'Free SEO Audit': {
        text: 'Great choice! Our SEO audit will analyze your website\'s performance and identify opportunities for improvement.\n\nI\'ll need your email to send you the detailed report. Can you provide that?',
        showEmailCapture: true
      },
      'Pricing Info': {
        text: 'Our pricing varies based on your specific needs and goals. Here\'s a general overview:\n\n• SEO Services: $2,000 - $8,000/month\n• Web Design: $5,000 - $25,000\n• Paid Advertising: $1,500 - $10,000/month\n• Branding: $3,000 - $15,000\n\nWould you like a custom quote for your project?',
        options: ['Get Custom Quote', 'Schedule Consultation', 'View Case Studies']
      },
      'Portfolio': {
        text: 'Check out some of our recent success stories:\n\n🚀 E-commerce Store: +340% traffic growth\n🎨 Restaurant Chain: Complete brand redesign\n💻 SaaS Platform: +220% conversion rate\n📱 Fitness App: +400% user acquisition\n\nWould you like to see more details about any of these projects?',
        options: ['View Case Studies', 'Get Similar Results', 'Talk to Human']
      },
      'Talk to Human': {
        text: 'I\'d be happy to connect you with one of our marketing specialists!\n\nPlease provide your email and I\'ll have someone reach out within 24 hours.',
        showEmailCapture: true
      },
      'Get Custom Quote': {
        text: 'Perfect! To provide you with an accurate quote, I\'ll need some information about your project.\n\nCan you share your email so we can send you a detailed questionnaire?',
        showEmailCapture: true
      },
      'Schedule Consultation': {
        text: 'Excellent! Our team would love to discuss your project in detail.\n\nPlease provide your email and preferred contact time, and we\'ll schedule a free 30-minute consultation.',
        showEmailCapture: true
      },
      'View Case Studies': {
        text: 'Our case studies showcase real results from real clients. You can find detailed breakdowns of our strategies and outcomes.\n\nWould you like me to send you our latest case study portfolio via email?',
        showEmailCapture: true
      },
      'Get Similar Results': {
        text: 'We\'d love to help you achieve similar growth! Our team specializes in creating custom strategies for each client.\n\nLet\'s start with a free consultation. Can I get your email to schedule a call?',
        showEmailCapture: true
      }
    };

    const response = responses[userMessage] || {
      text: 'I understand you\'re interested in learning more! Let me connect you with one of our specialists who can provide detailed information.\n\nCan I get your email address?',
      showEmailCapture: true
    };

    addMessage('bot', response.text, response.options || []);
    
    if (response.showEmailCapture) {
      setShowEmailCapture(true);
    }
  };

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      addMessage('user', inputValue);
      setInputValue('');
      setIsTyping(true);
      
      setTimeout(() => {
        setIsTyping(false);
        handleBotResponse(inputValue);
      }, 1000);
    }
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsEmailSubmitted(true);
      addMessage('bot', 'Perfect! Thank you for providing your email. We\'ll be in touch soon with the information you requested.\n\nIs there anything else I can help you with today?');
      setShowEmailCapture(false);
      
      // Here you would typically send the email to your backend
      console.log('Email captured:', email);
      
      setTimeout(() => {
        setIsEmailSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const initialOptions = [
    'Free SEO Audit',
    'Pricing Info',
    'Portfolio',
    'Talk to Human'
  ];

  return (
    <>
      {/* Chatbot Toggle Button */}
      <motion.button
        className={`chatbot-toggle ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 300 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FaTimes />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FaRobot />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-window"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
          >
            {/* Chat Header */}
            <div className="chat-header">
              <div className="chat-title">
                <FaRobot className="bot-icon" />
                <div>
                  <h4>TrendBot</h4>
                  <span className="status">Online</span>
                </div>
              </div>
              <button 
                className="minimize-btn"
                onClick={() => setIsOpen(false)}
              >
                <FaChevronDown />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="chat-messages">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`message ${message.sender}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="message-avatar">
                    {message.sender === 'user' ? <FaUser /> : <FaRobot />}
                  </div>
                  <div className="message-content">
                    <div className="message-text">
                      {message.text.split('\n').map((line, index) => (
                        <span key={index}>
                          {line}
                          {index < message.text.split('\n').length - 1 && <br />}
                        </span>
                      ))}
                    </div>
                    {message.options && message.options.length > 0 && (
                      <div className="quick-replies">
                        {message.options.map((option, index) => (
                          <button
                            key={index}
                            className="quick-reply"
                            onClick={() => handleQuickReply(option)}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Initial Quick Replies */}
              {messages.length === 1 && (
                <motion.div
                  className="initial-options"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="quick-replies">
                    {initialOptions.map((option, index) => (
                      <button
                        key={index}
                        className="quick-reply"
                        onClick={() => handleQuickReply(option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  className="message bot typing"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="message-avatar">
                    <FaRobot />
                  </div>
                  <div className="message-content">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Email Capture Form */}
            {showEmailCapture && (
              <motion.div
                className="email-capture"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <form onSubmit={handleEmailSubmit}>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="email-input"
                  />
                  <button 
                    type="submit" 
                    className="email-submit-btn"
                    disabled={isEmailSubmitted}
                  >
                    {isEmailSubmitted ? (
                      <>
                        <FaCheck />
                        Sent!
                      </>
                    ) : (
                      <>
                        <FaPaperPlane />
                        Send
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            )}

            {/* Chat Input */}
            {!showEmailCapture && (
              <div className="chat-input">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="message-input"
                />
                <button 
                  onClick={handleSendMessage}
                  className="send-btn"
                  disabled={!inputValue.trim()}
                >
                  <FaPaperPlane />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;


