import express from 'express';
import { logger } from '../config/logger.js';

const router = express.Router();

// Simple chatbot response generator
const generateBotResponse = (userMessage: string): string => {
  // Convert to lowercase for easier matching
  const message = userMessage.toLowerCase();
  
  // Home page responses
  const homeResponses = [
    "Our Home page gives you a quick overview of who we are and what we offer.",
    "The Home section introduces our services and highlights key solutions."
  ];
  
  // Solutions page responses
  const solutionsResponses = [
    "The Solutions page explains the AI-powered tools and services we provide.",
    "There you'll find details about how our AI solutions can help you save time and find opportunities."
  ];
  
  // Portfolio page responses
  const portfolioResponses = [
    "The Portfolio page showcases projects we've delivered for our clients.",
    "You can explore real-world examples of how our AI solutions made an impact."
  ];
  
  // Testimonials page responses
  const testimonialsResponses = [
    "On the Testimonials page, you can read feedback from clients who used our AI solutions.",
    "We feature stories and experiences from people and businesses we've helped."
  ];
  
  // Articles page responses
  const articlesResponses = [
    "The Articles page contains helpful guides and industry insights.",
    "It's where we publish tips, resources, and updates about AI technology and trends."
  ];
  
  // Events page responses
  const eventsResponses = [
    "The Events page lists our upcoming workshops and webinars.",
    "It's the best place to find details about learning and networking opportunities."
  ];
  
  // Contact page responses
  const contactResponses = [
    "Our Contact page gives you ways to reach us directly by form, email, or phone.",
    "If you'd like to connect, the Contact page has all the details."
  ];
  
  // Greeting responses
  const greetingResponses = [
    "Hi there! 👋 How are you today?",
    "Hello! Great to see you. How's it going?"
  ];
  
  // Small talk responses
  const smallTalkResponses = [
    "I'm doing great, thanks for asking! How about you?",
    "Glad to hear that! 😊 What would you like to explore today?",
    "I'm good too, thanks! Ready to help you out."
  ];
  
  // Introduction responses
  const introductionResponses = [
    "Nice to meet you, " + (userMessage.match(/(?:i am|i'm|my name is)\s+(\w+)/i)?.[1] || "there") + "! How can I help you today?",
    "Glad to meet you! Would you like to know more about our AI solutions or website pages?"
  ];
  
  // Name question responses
  const nameQuestionResponses = [
    "I'm your AI assistant 🤖, here to help you with AI solutions and website details.",
    "You can call me your AI guide! I'm here to make things easier for you."
  ];
  
  // AI Solutions responses
  const aiSolutionsResponses = [
    "Our AI solutions are designed to simplify processes and improve productivity with smart automation.",
    "We use AI to match people with opportunities and help businesses optimize their workflows.",
    "The Solutions page explains how we integrate AI technology to save time and deliver results."
  ];
  
  // Fallback responses
  const fallbackResponses = [
    "Hmm, I didn't catch that. Would you like to know about AI solutions, or one of our pages like Home, Solutions, or Portfolio?",
    "I can share details about AI solutions, or explain our website pages like Articles, Events, and Contact. Which one interests you?"
  ];
  
  // Match keywords to responses
  if (message.includes('hello') || message.includes('hi') || message.includes('hey') || message.includes('hii')) {
    return greetingResponses[Math.floor(Math.random() * greetingResponses.length)];
  }
  
  if (message.includes('how are you') || message.includes('i am fine') || message.includes('i\'m fine')) {
    return smallTalkResponses[Math.floor(Math.random() * smallTalkResponses.length)];
  }
  
  if (message.includes('i am') || message.includes('i\'m') || message.includes('my name is')) {
    return introductionResponses[Math.floor(Math.random() * introductionResponses.length)];
  }
  
  if (message.includes('what is your name') || message.includes('your name')) {
    return nameQuestionResponses[Math.floor(Math.random() * nameQuestionResponses.length)];
  }
  
  if (message.includes('home') || message.includes('main page')) {
    return homeResponses[Math.floor(Math.random() * homeResponses.length)];
  }
  
  if (message.includes('solution') || message.includes('ai solution')) {
    return aiSolutionsResponses[Math.floor(Math.random() * aiSolutionsResponses.length)];
  }
  
  if (message.includes('portfolio') || message.includes('projects')) {
    return portfolioResponses[Math.floor(Math.random() * portfolioResponses.length)];
  }
  
  if (message.includes('testimonial') || message.includes('feedback')) {
    return testimonialsResponses[Math.floor(Math.random() * testimonialsResponses.length)];
  }
  
  if (message.includes('article') || message.includes('blog')) {
    return articlesResponses[Math.floor(Math.random() * articlesResponses.length)];
  }
  
  if (message.includes('event') || message.includes('workshop') || message.includes('webinar')) {
    return eventsResponses[Math.floor(Math.random() * eventsResponses.length)];
  }
  
  if (message.includes('contact') || message.includes('reach')) {
    return contactResponses[Math.floor(Math.random() * contactResponses.length)];
  }
  
  // Return a random fallback response if no specific keywords match
  return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
};

// Chatbot API endpoint
router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }
    
    // Generate a response
    const botResponse = generateBotResponse(message);
    
    // Log the interaction for analytics
    logger.info('Chatbot interaction', { 
      userMessage: message, 
      botResponse 
    });
    
    // Return the response
    res.json({
      success: true,
      response: botResponse,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    logger.error('Chatbot error:', error);
    res.status(500).json({ error: 'Failed to process chat message' });
  }
});

export const chatbotRoutes = router;