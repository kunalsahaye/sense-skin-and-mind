/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence, useScroll, useTransform, useInView, useSpring, useMotionValue } from 'motion/react';
import Lenis from 'lenis';
import { 
  ArrowRight, 
  ChevronDown, 
  Instagram, 
  MapPin, 
  Phone, 
  Mail, 
  Sparkles, 
  Heart, 
  Brain, 
  User,
  Menu,
  X,
  ChevronRight,
  Check,
  Star,
  ShieldCheck,
  Sun,
  MessageCircle,
  Send,
  Facebook,
  Youtube,
  Play
} from 'lucide-react';

// --- Asset Imports ---
// Local assets are currently broken or missing; using AI generation in-app.

// --- Components ---

const FloatingCallButton = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 3 }}
      className="fixed bottom-32 right-8 z-40"
    >
      <Magnetic>
        <a
          href="tel:+1234567890"
          className="w-16 h-16 rounded-full glass-dark flex items-center justify-center text-espresso hover:bg-cashmere hover:text-alabaster transition-all duration-500 shadow-xl group"
        >
          <Phone size={24} className="group-hover:scale-110 transition-transform" />
          <span className="absolute right-full mr-4 px-4 py-2 bg-espresso text-alabaster text-[10px] uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
            Call Our Concierge
          </span>
        </a>
      </Magnetic>
    </motion.div>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-cashmere origin-left z-[100]"
      style={{ scaleX }}
    />
  );
};

const Magnetic = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: x * 0.2, y: y * 0.2 }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
};

const FloatingParticles = () => {
  const colors = ['bg-cashmere', 'bg-rose', 'bg-mist', 'bg-gold'];
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%" 
          }}
          animate={{ 
            opacity: [0, 0.4, 0],
            y: [null, "-=150"],
            x: [null, (Math.random() - 0.5) * 80]
          }}
          transition={{ 
            duration: Math.random() * 15 + 10, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 10
          }}
          className={`absolute ${Math.random() > 0.5 ? 'w-2 h-2' : 'w-1 h-1'} ${colors[i % colors.length]} rounded-full blur-[1px] shadow-[0_0_10px_rgba(255,255,255,0.3)]`}
        />
      ))}
    </div>
  );
};

const CustomCursor = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const springConfig = { stiffness: 400, damping: 30, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer') ||
        target.role === 'button';
      
      setIsHovering(isInteractive);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  return (
    <>
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 pointer-events-none z-[9999] hidden lg:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
      >
        <motion.div
          className="w-full h-full rounded-full border border-cashmere/50"
          animate={{
            scale: isClicking ? 0.8 : (isHovering ? 1.5 : 1),
            backgroundColor: isHovering ? 'rgba(212, 197, 185, 0.15)' : 'transparent',
            borderColor: isHovering ? 'rgba(212, 197, 185, 0.8)' : 'rgba(212, 197, 185, 0.4)',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        />
      </motion.div>

      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 pointer-events-none z-[9999] hidden lg:block"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: isVisible ? 1 : 0,
        }}
      >
        <motion.div
          className="w-full h-full bg-cashmere rounded-full shadow-sm"
          animate={{
            scale: isClicking ? 2 : (isHovering ? 0.5 : 1),
          }}
        />
      </motion.div>
    </>
  );
};

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // Small delay after 100%
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 3) + 1;
        return next > 100 ? 100 : next;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-[200] bg-alabaster flex flex-col items-center justify-center"
    >
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          rotate: { duration: 10, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        }}
        className="mb-8"
      >
        <Sun size={48} className="text-cashmere fill-cashmere/10" />
      </motion.div>
      
      <div className="flex flex-col items-center gap-6">
        <Logo className="opacity-50" />
        <div className="flex flex-col items-center gap-3">
          <div className="w-64 h-[2px] bg-espresso/5 relative overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="absolute top-0 left-0 h-full bg-cashmere"
            />
          </div>
          <div className="flex justify-between w-64">
            <span className="text-[9px] uppercase tracking-[0.4em] text-cashmere font-bold">
              Loading Sanctuary
            </span>
            <span className="text-[9px] uppercase tracking-[0.4em] text-cashmere font-bold">
              {progress}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Welcome to Sense Skin & Mind. How can I assist you today?", isBot: true }
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages([...messages, { text: input, isBot: false }]);
    setInput("");
    
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        text: "Thank you for reaching out. Our concierge will be with you shortly. Would you like to see our treatment menu?", 
        isBot: true 
      }]);
    }, 1000);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-[90] w-14 h-14 bg-espresso text-alabaster rounded-full flex items-center justify-center shadow-xl hover:bg-cashmere transition-all duration-500"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-28 right-8 z-[90] w-[350px] bg-white rounded-3xl shadow-2xl overflow-hidden border border-espresso/5"
          >
            <div className="bg-espresso p-6 text-alabaster flex items-center gap-4">
              <div className="w-10 h-10 bg-cashmere/20 rounded-full flex items-center justify-center">
                <Sun size={20} className="text-cashmere" />
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest">Sense Concierge</h4>
                <span className="text-[10px] text-alabaster/60 uppercase tracking-widest">Always here for you</span>
              </div>
            </div>

            <div className="h-[350px] p-6 overflow-y-auto space-y-4 bg-alabaster/30">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-xs leading-relaxed ${msg.isBot ? 'bg-white text-espresso border border-espresso/5' : 'bg-espresso text-alabaster'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSend} className="p-4 bg-white border-t border-espresso/5 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-alabaster/50 p-3 rounded-xl text-xs focus:outline-none focus:ring-1 ring-cashmere"
              />
              <button type="submit" className="w-10 h-10 bg-espresso text-alabaster rounded-xl flex items-center justify-center hover:bg-cashmere transition-colors">
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const OfferPopup = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed bottom-8 left-8 z-[90] w-[300px] glass-dark p-8 rounded-3xl border border-espresso/10"
    >
      <button 
        onClick={() => setIsVisible(false)}
        className="absolute top-4 right-4 text-espresso/40 hover:text-espresso"
      >
        <X size={16} />
      </button>
      <span className="text-[10px] uppercase tracking-[0.3em] text-cashmere mb-2 block font-bold">Special Invitation</span>
      <h4 className="text-xl font-serif mb-4">Complimentary Consultation.</h4>
      <p className="text-xs text-espresso/60 leading-relaxed mb-6">
        Begin your journey with a one-on-one session with our lead aesthetic specialist. Limited slots available this month.
      </p>
      <button className="w-full py-3 bg-espresso text-alabaster rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-cashmere transition-colors">
        Claim Offer
      </button>
    </motion.div>
  );
};

const Logo = ({ className = "", color = "#1A1A1A" }: { className?: string; color?: string }) => (
  <div className={`flex items-baseline gap-2 ${className}`}>
    <span className="font-cursive text-4xl lowercase leading-none transition-colors duration-500" style={{ color: color === "#1A1A1A" ? "#D4AF37" : color }}>sense</span>
    <span className="font-sans text-[10px] uppercase tracking-[0.4em] font-semibold transition-colors duration-500" style={{ color }}>Skin & Mind</span>
  </div>
);

const BookingFlow = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    category: "",
    treatment: "",
    time: "",
    name: "",
    email: ""
  });

  const categories = ["Aesthetics", "Skin & Hair", "Psychiatry", "Counseling"];
  const treatments: Record<string, string[]> = {
    "Aesthetics": ["The Signature Lift", "Dermal Harmony", "Radiance Peel", "Sculpt & Define"],
    "Skin & Hair": ["Clinical Dermatology", "Follicle Revival", "Hydra-Glow Facial", "Laser Clarity"],
    "Psychiatry": ["Integrative Assessment", "Neuro-Wellness", "Stress Resilience", "Sleep Sanctuary"],
    "Counseling": ["Compassionate Dialogue", "Couples Harmony", "Mindfulness Coaching", "Grief & Transition"]
  };

  const timeSlots = ["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-espresso/40 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-alabaster rounded-3xl shadow-2xl overflow-hidden"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-espresso/40 hover:text-espresso transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8 md:p-12">
          <div className="flex space-x-2 mb-12">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className={`h-1 flex-1 rounded-full transition-colors duration-500 ${step >= i ? 'bg-cashmere' : 'bg-espresso/5'}`}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-cashmere mb-2 block font-bold">Step 01</span>
                <h2 className="text-3xl font-serif mb-8 text-espresso">Select a Discipline</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setBookingData({...bookingData, category: cat}); nextStep(); }}
                      className="p-6 border border-espresso/5 rounded-2xl text-left hover:border-cashmere hover:bg-white transition-all duration-300 group"
                    >
                      <span className="text-sm uppercase tracking-widest font-bold text-espresso/60 group-hover:text-espresso transition-colors">{cat}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-cashmere mb-2 block font-bold">Step 02</span>
                <h2 className="text-3xl font-serif mb-8 text-espresso">Choose Treatment</h2>
                <div className="grid grid-cols-1 gap-3">
                  {treatments[bookingData.category].map((t) => (
                    <button
                      key={t}
                      onClick={() => { setBookingData({...bookingData, treatment: t}); nextStep(); }}
                      className="p-5 border border-espresso/5 rounded-2xl text-left hover:border-cashmere hover:bg-white transition-all duration-300 flex justify-between items-center group"
                    >
                      <span className="text-sm font-medium text-espresso/80 group-hover:text-espresso">{t}</span>
                      <ChevronRight size={16} className="text-espresso/20 group-hover:text-cashmere" />
                    </button>
                  ))}
                </div>
                <button onClick={prevStep} className="mt-8 text-xs uppercase tracking-widest text-espresso/40 hover:text-espresso transition-colors">Back</button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-cashmere mb-2 block font-bold">Step 03</span>
                <h2 className="text-3xl font-serif mb-8 text-espresso">Select Time</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => { setBookingData({...bookingData, time: time}); nextStep(); }}
                      className="p-4 border border-espresso/5 rounded-xl text-center hover:border-cashmere hover:bg-white transition-all duration-300"
                    >
                      <span className="text-xs font-bold text-espresso/60">{time}</span>
                    </button>
                  ))}
                </div>
                <button onClick={prevStep} className="mt-8 text-xs uppercase tracking-widest text-espresso/40 hover:text-espresso transition-colors">Back</button>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-cashmere mb-2 block font-bold">Step 04</span>
                <h2 className="text-3xl font-serif mb-8 text-espresso">Your Details</h2>
                <div className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Full Name"
                    className="w-full p-4 bg-white border border-espresso/5 rounded-xl focus:outline-none focus:border-cashmere transition-colors"
                    onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                  />
                  <input 
                    type="email" 
                    placeholder="Email Address"
                    className="w-full p-4 bg-white border border-espresso/5 rounded-xl focus:outline-none focus:border-cashmere transition-colors"
                    onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                  />
                  <button 
                    onClick={nextStep}
                    className="w-full py-5 bg-espresso text-alabaster rounded-xl text-xs uppercase tracking-[0.3em] font-bold hover:bg-cashmere transition-colors"
                  >
                    Confirm Appointment
                  </button>
                </div>
                <button onClick={prevStep} className="mt-8 text-xs uppercase tracking-widest text-espresso/40 hover:text-espresso transition-colors">Back</button>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div 
                key="step5"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-sage/20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Check size={40} className="text-sage" />
                </div>
                <h2 className="text-3xl font-serif mb-4 text-espresso">Request Received.</h2>
                <p className="text-espresso/60 leading-relaxed mb-8">
                  Thank you, {bookingData.name.split(' ')[0]}. Our concierge will contact you shortly to finalize your {bookingData.treatment} at {bookingData.time}.
                </p>
                <button 
                  onClick={onClose}
                  className="px-12 py-4 border border-espresso/10 rounded-full text-xs uppercase tracking-[0.3em] font-bold hover:bg-espresso hover:text-alabaster transition-all duration-500"
                >
                  Close
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

const Navbar = ({ onOpenBooking }: { onOpenBooking: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true); // Default to dark (white text) for Hero
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    // Intersection Observer to detect section theme
    const observerOptions = {
      root: null,
      rootMargin: '-10% 0px -85% 0px', // Detect when section is at the top
      threshold: 0
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const theme = entry.target.getAttribute('data-theme');
          setIsDarkTheme(theme === 'dark');
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    const sections = document.querySelectorAll('section[data-theme], footer[data-theme]');
    sections.forEach(section => observer.observe(section));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const textColorClass = isDarkTheme ? 'text-alabaster' : 'text-espresso';
  const hoverColorClass = isDarkTheme ? 'hover:text-gold' : 'hover:text-gold';

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'py-4' : 'py-8'}`}>
      <div className={`max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center transition-all duration-700 ${isScrolled ? 'glass-dark rounded-full py-4 px-10 mx-6 md:mx-12 shadow-xl shadow-espresso/5' : ''}`}>
        <Logo color={isDarkTheme ? '#F5F5F0' : '#1A1A1A'} />
        
        <div className={`hidden md:flex space-x-12 text-[11px] uppercase tracking-[0.35em] font-bold transition-colors duration-500 ${textColorClass}`}>
          <a href="#philosophy" className={`${hoverColorClass} transition-colors drop-shadow-sm`}>Philosophy</a>
          <a href="#treatments" className={`${hoverColorClass} transition-colors drop-shadow-sm`}>Treatments</a>
          <a href="#art" className={`${hoverColorClass} transition-colors drop-shadow-sm`}>Art</a>
          <a href="#specialists" className={`${hoverColorClass} transition-colors drop-shadow-sm`}>Specialists</a>
        </div>

        <Magnetic>
          <button 
            onClick={onOpenBooking}
            className={`hidden md:block px-10 py-4 ${isDarkTheme ? 'bg-alabaster text-espresso hover:bg-gold hover:text-alabaster' : 'bg-espresso text-alabaster hover:bg-gold'} text-[11px] uppercase tracking-[0.35em] font-bold transition-all duration-700 rounded-full shadow-lg hover:shadow-gold/20`}
          >
            Book Now
          </button>
        </Magnetic>

        <button className={`md:hidden transition-colors duration-500 ${textColorClass}`} onClick={() => setIsMobileMenuOpen(true)}>
          <Menu size={24} />
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-alabaster z-[60] flex flex-col p-12"
          >
            <button className="self-end mb-12" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className="flex flex-col space-y-8 text-3xl font-serif">
              <a href="#philosophy" onClick={() => setIsMobileMenuOpen(false)}>Philosophy</a>
              <a href="#treatments" onClick={() => setIsMobileMenuOpen(false)}>Treatments</a>
              <a href="#art" onClick={() => setIsMobileMenuOpen(false)}>Art</a>
              <a href="#specialists" onClick={() => setIsMobileMenuOpen(false)}>Specialists</a>
            </div>
            <div className="mt-auto">
              <button 
                onClick={() => { setIsMobileMenuOpen(false); onOpenBooking(); }}
                className="w-full py-6 bg-espresso text-alabaster rounded-full text-xs uppercase tracking-[0.4em] font-bold"
              >
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onOpenBooking }: { onOpenBooking: () => void }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <section data-theme="dark" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-alabaster">
      {/* Immersive Background Layers with Reveal */}
      <motion.div 
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        style={{ y, scale, opacity }} 
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZszn2Y_mxlOEe3F_RQn1OfWWJKRdv0aQ7Ryg2vmMDmitBRP7HL2r39_G8UqIU4Qkgk9PVIDtAa7urvgf3MlFLaSp5eROdywyFWEStqE7Kzt3_gXzsDQ-c5XTjomOBN0G6bFaRURVglljd6urZdhcn1xtpVsHmxVxAj2r8WBuqtlvadGqcu9SixLQJNp5Frfd7i40ZgHojDrUS_9Lr_OjDJVmIwtn5tCaXwAMPUHnxjp8CWNvb-mmGYcd1g_lxghMp386Kcsfgpw8" 
          alt="Serene wellness sanctuary" 
          className="w-full h-full object-cover brightness-[0.85]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/40 via-transparent to-alabaster" />
      </motion.div>

      {/* Vertical Rail Text - Left */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-12 z-20">
        <span className="writing-mode-vertical rotate-180 text-[10px] uppercase tracking-[0.8em] text-alabaster/40 font-bold">
          Est. 2026
        </span>
        <div className="w-[1px] h-24 bg-alabaster/20" />
        <span className="writing-mode-vertical rotate-180 text-[10px] uppercase tracking-[0.8em] text-alabaster/40 font-bold">
          Sense Clinic
        </span>
      </div>

      {/* Vertical Rail Text - Right */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-12 z-20">
        <div className="flex flex-col gap-4">
          <a href="#" className="text-alabaster/40 hover:text-cashmere transition-colors"><Instagram size={14} /></a>
          <a href="#" className="text-alabaster/40 hover:text-cashmere transition-colors"><Facebook size={14} /></a>
          <a href="#" className="text-alabaster/40 hover:text-cashmere transition-colors"><Youtube size={14} /></a>
        </div>
        <div className="w-[1px] h-24 bg-alabaster/20" />
        <span className="writing-mode-vertical rotate-180 text-[10px] uppercase tracking-[0.8em] text-alabaster/40 font-bold">
          Social Sanctuary
        </span>
      </div>

      <div className="relative z-10 text-center px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="mb-12 flex flex-col items-center"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-12 h-[1px] bg-cashmere/40" />
            <span className="text-[10px] uppercase tracking-[0.6em] text-cashmere font-bold">
              The Art of Healing
            </span>
            <div className="w-12 h-[1px] bg-cashmere/40" />
          </div>
        </motion.div>

        <div className="relative">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 1.2 }}
            className="text-6xl md:text-[10vw] text-alabaster leading-[0.9] font-serif mb-12"
          >
            Pure <br /> 
            <span className="italic font-light text-gradient-gold">Sanctuary.</span>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, delay: 1.8 }}
            className="absolute -top-12 -right-12 w-32 h-32 border border-gold/20 rounded-full flex items-center justify-center hidden md:flex glass shadow-[0_0_30px_rgba(197,160,89,0.1)]"
          >
            <div className="text-[8px] uppercase tracking-[0.3em] text-gold text-center leading-relaxed font-bold">
              Sense <br /> Skin & Mind
            </div>
          </motion.div>
        </div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-alabaster/80 text-lg md:text-xl font-light mb-16 max-w-2xl mx-auto leading-relaxed"
        >
          Where elite dermatology meets psychiatric soul-care. A holistic journey to your most radiant self.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-8"
        >
          <Magnetic>
            <button 
              onClick={onOpenBooking}
              className="group relative px-12 py-6 overflow-hidden rounded-full bg-alabaster text-espresso text-[11px] uppercase tracking-[0.4em] font-bold transition-all duration-700 hover:px-16"
            >
              <span className="relative z-10">Begin Your Journey</span>
              <motion.div 
                className="absolute inset-0 bg-cashmere origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </button>
          </Magnetic>
          
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-espresso/20 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Patient" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={10} className="fill-gold text-gold" />)}
              </div>
              <p className="text-[9px] uppercase tracking-widest text-alabaster/60 font-bold">Trusted by 5,000+ Patients</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[9px] uppercase tracking-[0.5em] text-alabaster/40 font-bold">Discover</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-alabaster/40 to-transparent" />
      </motion.div>
    </section>
  );
};

const FlowerTicker = ({ reverse = false }: { reverse?: boolean }) => {
  const flowers = [
    { name: "Peony", url: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?q=80&w=200&auto=format&fit=crop" },
    { name: "Rose", url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=200&auto=format&fit=crop" },
    { name: "Lily", url: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?q=80&w=200&auto=format&fit=crop" },
    { name: "Tulip", url: "https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?q=80&w=200&auto=format&fit=crop" },
    { name: "Daisy", url: "https://images.unsplash.com/photo-1464820453369-31d2c0b601af?q=80&w=200&auto=format&fit=crop" },
    { name: "Orchid", url: "https://images.unsplash.com/photo-1534885322321-4faa8d870d7f?q=80&w=200&auto=format&fit=crop" },
    { name: "Lavender", url: "https://images.unsplash.com/photo-1471943311424-646960669fbc?q=80&w=200&auto=format&fit=crop" },
    { name: "Lotus", url: "https://images.unsplash.com/photo-1502675135487-e971002a6adb?q=80&w=200&auto=format&fit=crop" },
  ];

  // Duplicate the list to create a seamless loop
  const tickerItems = [...flowers, ...flowers, ...flowers, ...flowers];

  return (
    <div className="py-12 bg-alabaster border-y border-espresso/5 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-alabaster to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-alabaster to-transparent z-10" />
      
      <motion.div 
        className="flex gap-12 items-center whitespace-nowrap"
        animate={{ x: reverse ? [-1920, 0] : [0, -1920] }}
        transition={{ 
          duration: 40, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      >
        {tickerItems.map((flower, idx) => (
          <div key={idx} className="flex items-center gap-6 group">
            <div className="w-24 h-24 rounded-full overflow-hidden border border-espresso/10 grayscale hover:grayscale-0 transition-all duration-700">
              <img 
                src={flower.url} 
                alt={flower.name} 
                className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-[10px] uppercase tracking-[0.5em] text-espresso/30 font-bold group-hover:text-cashmere transition-colors">
              {flower.name}
            </span>
            <div className="w-2 h-2 rounded-full bg-cashmere/20" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const WellnessTicker = ({ reverse = false, speed = 30 }: { reverse?: boolean; speed?: number }) => {
  const words = [
    "Serenity", "Vitality", "Balance", "Glow", "Mindfulness", 
    "Renewal", "Harmony", "Radiance", "Essence", "Tranquility"
  ];

  const tickerItems = [...words, ...words, ...words, ...words];

  return (
    <div className="py-8 bg-espresso overflow-hidden relative">
      <motion.div 
        className="flex gap-24 items-center whitespace-nowrap"
        animate={{ x: reverse ? [-2500, 0] : [0, -2500] }}
        transition={{ 
          duration: speed, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      >
        {tickerItems.map((word, idx) => (
          <div key={idx} className="flex items-center gap-24">
            <span className="text-4xl md:text-6xl font-serif italic text-alabaster/10 hover:text-cashmere transition-colors duration-700 cursor-default">
              {word}
            </span>
            <div className="w-3 h-3 rounded-full bg-cashmere/30" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const Philosophy = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="philosophy" ref={ref} data-theme="light" className="py-24 md:py-60 px-6 md:px-12 bg-gradient-pearl overflow-hidden relative">
      {/* Decorative Text */}
      <div className="absolute top-20 right-[-5%] text-[20vw] font-serif text-espresso/[0.02] pointer-events-none select-none">
        Essence
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-8 h-[1px] bg-gold" />
              <span className="text-[10px] uppercase tracking-[0.5em] text-gold font-bold">Our Philosophy</span>
            </div>
            <h2 className="text-5xl md:text-7xl mb-12 leading-[1.1] font-serif">
              True beauty <br /> 
              <span className="italic text-gradient-gold font-light">is a state of mind.</span>
            </h2>
            <p className="text-xl md:text-2xl font-light leading-relaxed text-espresso/80 mb-12 italic font-serif max-w-xl">
              "We believe that external radiance and internal peace are deeply connected. Sense Skin & Mind Clinic brings together elite dermatologists and dedicated psychiatrists to treat you as a whole person."
            </p>
            
            <div className="flex items-center gap-8">
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-espresso">15+</span>
                <span className="text-[9px] uppercase tracking-widest text-espresso/40 font-bold">Years Experience</span>
              </div>
              <div className="w-[1px] h-12 bg-espresso/10" />
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-espresso">50+</span>
                <span className="text-[9px] uppercase tracking-widest text-espresso/40 font-bold">Expert Specialists</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 100, scale: 1.1 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(42,39,35,0.15)]">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
              alt="Clinic interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/20 to-transparent" />
          </div>
          
          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-12 -left-12 w-48 h-48 glass rounded-full flex items-center justify-center p-8 text-center shadow-2xl z-20"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-espresso font-bold leading-relaxed">
              Award Winning <br /> Wellness Sanctuary
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const TreatmentMenu = () => {
  const [activeTab, setActiveTab] = useState("Aesthetics");
  
  const categories = ["Aesthetics", "Skin & Hair", "Psychiatry", "Counseling"];
  
  const treatments = {
    "Aesthetics": [
      { name: "The Signature Lift", desc: "Non-surgical facial rejuvenation focusing on natural structural balance." },
      { name: "Dermal Harmony", desc: "Precision fillers curated to enhance your unique features without over-correction." },
      { name: "Radiance Peel", desc: "Advanced chemical resurfacing to reveal a luminous, even-toned complexion." },
      { name: "Sculpt & Define", desc: "Targeted contouring treatments for a refined and youthful silhouette." }
    ],
    "Skin & Hair": [
      { name: "Clinical Dermatology", desc: "Expert diagnosis and medical care for complex skin conditions and health." },
      { name: "Follicle Revival", desc: "Advanced hair restoration therapies combining clinical science with nutrition." },
      { name: "Hydra-Glow Facial", desc: "Deep hydration and skin nutrition for an immediate, healthy sanctuary glow." },
      { name: "Laser Clarity", desc: "Precision laser treatments for pigmentation, redness, and texture refinement." }
    ],
    "Psychiatry": [
      { name: "Integrative Assessment", desc: "Comprehensive mental health evaluation considering biological and lifestyle factors." },
      { name: "Neuro-Wellness", desc: "Medical management focused on restoring cognitive balance and emotional stability." },
      { name: "Stress Resilience", desc: "Clinical support and medical guidance for burnout, anxiety, and modern life stress." },
      { name: "Sleep Sanctuary", desc: "Specialized psychiatric care to restore natural, restorative sleep patterns." }
    ],
    "Counseling": [
      { name: "Compassionate Dialogue", desc: "Individual talk therapy in a safe, confidential, and empathetic environment." },
      { name: "Couples Harmony", desc: "Relationship counseling focused on connection, communication, and mutual growth." },
      { name: "Mindfulness Coaching", desc: "Guided emotional regulation and presence-based therapy for inner peace." },
      { name: "Grief & Transition", desc: "Dedicated support for navigating life's most challenging emotional shifts." }
    ]
  };

  return (
    <section id="treatments" data-theme="light" className="py-24 md:py-40 px-6 md:px-12 bg-alabaster">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.5em] text-cashmere mb-4 block font-bold">The Menu</span>
          <h2 className="text-4xl md:text-6xl mb-8 font-serif">Services & Treatments.</h2>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-12 mt-12 border-b border-espresso/5 pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`relative py-2 text-xs uppercase tracking-[0.2em] font-bold transition-colors duration-500 ${activeTab === cat ? 'text-espresso' : 'text-espresso/30 hover:text-espresso/60'}`}
              >
                {cat}
                {activeTab === cat && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-cashmere"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12">
          <AnimatePresence mode="wait">
            {treatments[activeTab].map((item, idx) => (
              <motion.div
                key={activeTab + idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group"
              >
                <div className="flex justify-between items-baseline mb-4">
                  <h3 className="text-xl md:text-2xl font-serif group-hover:text-cashmere transition-colors duration-500">{item.name}</h3>
                  <div className="flex-1 border-b border-dotted border-espresso/10 mx-4 mb-1" />
                </div>
                <p className="text-espresso/60 font-light leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-24 text-center">
          <button className="px-12 py-5 border border-espresso/10 rounded-full text-xs uppercase tracking-[0.3em] font-bold hover:bg-espresso hover:text-alabaster transition-all duration-500">
            Download Full Menu (PDF)
          </button>
        </div>
      </div>
    </section>
  );
};

const ArtGallery = () => {
  const artworks = [
    {
      title: "Ephemeral Calm",
      artist: "Abstract Series 01",
      img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Mindscape",
      artist: "Abstract Series 02",
      img: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Organic Flow",
      artist: "Abstract Series 03",
      img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=2090&auto=format&fit=crop"
    }
  ];

  return (
    <section id="art" data-theme="light" className="py-24 md:py-40 px-6 md:px-12 bg-alabaster">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-[10px] uppercase tracking-[0.5em] text-cashmere mb-4 block font-bold">Artistic Accents</span>
          <h2 className="text-4xl md:text-6xl mb-6 font-serif">The Art of Healing.</h2>
          <p className="max-w-2xl mx-auto text-espresso/60 font-light">
            We believe that a beautiful environment fosters a beautiful mind. Our clinic is curated with original abstract works that invite reflection and tranquility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {artworks.map((art, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6 shadow-lg">
                <img 
                  src={art.img} 
                  alt={art.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-xl font-serif mb-1">{art.title}</h3>
              <p className="text-xs uppercase tracking-widest text-cashmere">{art.artist}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pillars = () => {
  const disciplines = [
    {
      title: "Advanced Aesthetics",
      desc: "Anti-aging, injectables, and facial harmony.",
      icon: <Sparkles className="text-cashmere" size={32} />,
      img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Skin & Hair Health",
      desc: "Clinical dermatology and hair restoration.",
      icon: <Heart className="text-cashmere" size={32} />,
      img: "https://images.unsplash.com/photo-1559599101-f09722fb4948?q=80&w=2069&auto=format&fit=crop"
    },
    {
      title: "Psychiatry",
      desc: "Medical mental health care and diagnosis.",
      icon: <Brain className="text-cashmere" size={32} />,
      img: "https://images.unsplash.com/photo-1527137342181-19aab11a8ee1?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Counseling & Therapy",
      desc: "Compassionate, confidential emotional support.",
      icon: <User className="text-cashmere" size={32} />,
      img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop"
    }
  ];

  return (
    <section id="disciplines" data-theme="light" className="py-24 md:py-40 px-6 md:px-12 bg-pearl">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <div>
            <span className="text-[10px] uppercase tracking-[0.5em] text-cashmere mb-4 block font-bold">Our Expertise</span>
            <h2 className="text-4xl md:text-6xl font-serif">Our Disciplines.</h2>
          </div>
          <p className="max-w-md text-espresso/60 mt-6 md:mt-0 font-light">
            A holistic approach to your well-being, bridging the gap between clinical excellence and aesthetic artistry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {disciplines.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              whileHover={{ y: -10 }}
              className="group relative bg-alabaster p-10 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="relative z-10">
                <div className="mb-8">{item.icon}</div>
                <h3 className="text-2xl mb-4">{item.title}</h3>
                <p className="text-espresso/60 font-light mb-8 leading-relaxed">{item.desc}</p>
                <div className="flex items-center text-xs uppercase tracking-widest font-semibold text-cashmere opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-[-10px] group-hover:translate-x-0">
                  Discover <ArrowRight size={14} className="ml-2" />
                </div>
              </div>
              <div className="absolute inset-0 bg-cashmere/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const experiences = [
    {
      title: "The Consultation",
      subtitle: "Understanding Your Essence",
      desc: "A deep, unhurried conversation to understand your goals and history. We map your unique skin and mind landscape to craft a bespoke journey tailored exclusively to your biology and lifestyle.",
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
      tags: ["Holistic Mapping", "Genetic Analysis", "Lifestyle Audit"]
    },
    {
      title: "The Treatment",
      subtitle: "Precision Meets Artistry",
      desc: "Pristine environments equipped with the world's most advanced technology. Every touch is intentional, every protocol is evidence-based, ensuring results that are as natural as they are profound.",
      img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
      tags: ["Advanced Tech", "Sterile Luxury", "Expert Hands"]
    },
    {
      title: "The Aftercare",
      subtitle: "Sustaining the Radiance",
      desc: "Continuous support and guidance as you transition into your new rhythm. We don't just treat; we empower you with the tools, products, and knowledge for lasting radiance and mental clarity.",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop",
      tags: ["24/7 Concierge", "Bespoke Kits", "Progress Tracking"]
    }
  ];

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section id="experience" ref={containerRef} data-theme="dark" className="relative bg-alabaster">
      {/* Header Section - Introduction */}
      <div className="h-[60vh] flex flex-col justify-center items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-[1px] bg-gold/30" />
            <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-bold">The Patient Journey</span>
            <div className="w-12 h-[1px] bg-gold/30" />
          </div>
          <h2 className="text-5xl md:text-8xl font-serif text-espresso leading-[0.9] mb-8">
            A Sanctuary of <br />
            <span className="italic text-gold">Transformation</span>
          </h2>
          <p className="max-w-xl mx-auto text-espresso/60 font-light leading-relaxed text-lg">
            Experience a meticulously crafted path where clinical excellence meets the serenity of a private retreat.
          </p>
        </motion.div>
      </div>

      {/* Main Split-Screen Experience */}
      <div className="relative flex flex-col lg:flex-row min-h-screen">
        
        {/* Left Side: Sticky Image Gallery */}
        <div className="hidden lg:block w-1/2 h-screen sticky top-0 overflow-hidden bg-espresso">
          {experiences.map((exp, idx) => {
            const start = idx / experiences.length;
            const end = (idx + 1) / experiences.length;
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const opacity = useTransform(scrollYProgress, [start, start + 0.1, end - 0.1, end], [0, 1, 1, 0]);
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const scale = useTransform(scrollYProgress, [start, end], [1.2, 1]);
            
            return (
              <motion.div
                key={idx}
                style={{ opacity }}
                className="absolute inset-0 z-0"
              >
                <motion.img
                  src={exp.img}
                  alt={exp.title}
                  style={{ scale }}
                  className="w-full h-full object-cover brightness-[0.8]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-espresso/20 to-espresso/60" />
                
                {/* Floating Image Caption */}
                <div className="absolute bottom-12 left-12 right-12">
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-6"
                  >
                    <div className="h-[1px] w-24 bg-gold" />
                    <span className="text-alabaster/60 text-[10px] uppercase tracking-[0.4em] font-bold">Phase 0{idx + 1}</span>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Side: Scrolling Content */}
        <div className="w-full lg:w-1/2">
          {experiences.map((exp, idx) => (
            <div key={idx} className="min-h-screen flex flex-col justify-center p-8 md:p-24 lg:p-32 border-b border-espresso/5">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-20%" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-4xl font-serif italic text-gold/40">0{idx + 1}</span>
                  <div className="h-[1px] flex-1 bg-gold/20" />
                </div>
                
                <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">
                  {exp.subtitle}
                </span>
                
                <h3 className="text-4xl md:text-6xl font-serif text-espresso mb-8 leading-tight">
                  {exp.title}
                </h3>
                
                <p className="text-lg md:text-xl text-espresso/70 font-light leading-relaxed mb-12">
                  {exp.desc}
                </p>

                {/* Feature Tags */}
                <div className="flex flex-wrap gap-3 mb-12">
                  {exp.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-4 py-2 rounded-full border border-espresso/10 text-[10px] uppercase tracking-widest text-espresso/60 font-bold">
                      {tag}
                    </span>
                  ))}
                </div>

                <Magnetic>
                  <button className="group relative flex items-center gap-6 text-[10px] uppercase tracking-[0.5em] font-bold text-espresso overflow-hidden py-4">
                    <span className="relative z-10">Discover More</span>
                    <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center group-hover:bg-gold group-hover:border-gold transition-all duration-500">
                      <ArrowRight size={14} className="group-hover:text-alabaster transition-colors" />
                    </div>
                    <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold group-hover:w-full transition-all duration-700" />
                  </button>
                </Magnetic>
              </motion.div>

              {/* Mobile Image (Visible only on small screens) */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="lg:hidden mt-16 rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl"
              >
                <img src={exp.img} alt={exp.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Vertical Progress Indicator (Desktop) */}
      <div className="fixed right-12 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4 z-50">
        <span className="writing-mode-vertical text-[8px] uppercase tracking-[0.5em] text-gold font-bold mb-4">Progress</span>
        <div className="h-48 w-[1px] bg-gold/20 relative">
          <motion.div 
            style={{ scaleY: scrollYProgress }}
            className="absolute top-0 left-0 w-full bg-gold origin-top"
          />
        </div>
      </div>

      {/* Final Outro */}
      <div className="h-[40vh] flex items-center justify-center bg-alabaster">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center"
        >
          <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center mx-auto mb-8">
            <Sparkles size={20} className="text-gold" />
          </div>
          <h4 className="text-2xl font-serif italic text-espresso">Your journey is just beginning.</h4>
        </motion.div>
      </div>
    </section>
  );
};

interface TransformationProps {
  key?: React.Key;
  before: string;
  after: string;
  title: string;
  duration: string;
}

const TransformationCard = ({ before, after, title, duration }: TransformationProps) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging && e.type !== 'touchmove') return;
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  const handleStart = () => setIsDragging(true);
  const handleEnd = () => setIsDragging(false);

  useEffect(() => {
    const handleGlobalEnd = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalEnd);
    window.addEventListener('touchend', handleGlobalEnd);
    return () => {
      window.removeEventListener('mouseup', handleGlobalEnd);
      window.removeEventListener('touchend', handleGlobalEnd);
    };
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div 
        ref={containerRef}
        className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden cursor-ew-resize shadow-xl group select-none"
        onMouseMove={handleMove}
        onMouseDown={handleStart}
        onTouchMove={handleMove}
        onTouchStart={handleStart}
      >
        {/* Before Image */}
        <div className="absolute inset-0 bg-alabaster/50 flex items-center justify-center">
          {before ? (
            <img 
              src={before} 
              alt="Before" 
              className="w-full h-full object-cover pointer-events-none"
            />
          ) : (
            <div className="text-[10px] uppercase tracking-widest text-espresso/20">Awaiting Image</div>
          )}
          <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-[8px] uppercase tracking-widest text-espresso font-bold">
            Before
          </div>
        </div>

        {/* After Image (Clipped) */}
        <div 
          className="absolute inset-0 overflow-hidden bg-alabaster/50 flex items-center justify-center"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          {after ? (
            <img 
              src={after} 
              alt="After" 
              className="w-full h-full object-cover pointer-events-none"
            />
          ) : (
            <div className="text-[10px] uppercase tracking-widest text-espresso/20">Awaiting Image</div>
          )}
          <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-[8px] uppercase tracking-widest text-espresso font-bold">
            After
          </div>
        </div>

        {/* Slider Handle */}
        <div 
          className="absolute inset-y-0 w-0.5 bg-white/50 backdrop-blur-sm z-20"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full glass-dark border border-white/20 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
            <div className="flex gap-0.5">
              <div className="w-0.5 h-3 bg-white/40 rounded-full" />
              <div className="w-0.5 h-3 bg-white/40 rounded-full" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="text-center">
        <h4 className="text-xs font-bold uppercase tracking-widest text-espresso mb-1">{title}</h4>
        <p className="text-[10px] italic text-espresso/40">{duration}</p>
      </div>
    </div>
  );
};

const BeforeAfter = () => {
  const [generatedImages, setGeneratedImages] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);

  const transformations = [
    {
      id: 'acne',
      before: generatedImages['before_acne'] || "",
      after: generatedImages['after_acne'] || "",
      title: "Acne Clearance",
      duration: "12 Weeks Protocol",
      prompts: {
        before: "A close-up, high-detail medical-style photo of a face with severe acne, inflammation, and redness. Neutral background, clinical lighting, professional photography.",
        after: "A close-up, high-detail medical-style photo of the same face as before, but now with perfectly clear, smooth, and healthy skin. No acne, no redness. Neutral background, clinical lighting, professional photography."
      }
    },
    {
      id: 'adult_acne',
      before: generatedImages['before_adult_acne'] || "",
      after: generatedImages['after_adult_acne'] || "",
      title: "Adult Acne Protocol",
      duration: "16 Weeks Protocol",
      prompts: {
        before: "A close-up photo of an adult woman with hormonal acne on her jawline and chin. Realistic skin texture, some scarring. Professional clinical style.",
        after: "A close-up photo of the same adult woman with a clear jawline and chin, healthy glowing skin, and minimal scarring. Professional clinical style."
      }
    },
    {
      id: 'tone',
      before: generatedImages['before_tone'] || "",
      after: generatedImages['after_tone'] || "",
      title: "Skin Tone Correction",
      duration: "8 Weeks Protocol",
      prompts: {
        before: "A close-up photo of skin with uneven tone, hyperpigmentation, and dark spots. Realistic texture, clinical lighting.",
        after: "A close-up photo of the same skin with perfectly even tone, bright and clear complexion. Realistic texture, clinical lighting."
      }
    }
  ];

  const generateAllImages = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const newImages: Record<string, string> = { ...generatedImages };

    try {
      for (const trans of transformations) {
        if (!newImages[`before_${trans.id}`]) {
          const beforeResp = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: [{ parts: [{ text: trans.prompts.before }] }],
          });
          const beforePart = beforeResp.candidates?.[0]?.content?.parts.find(p => p.inlineData);
          if (beforePart?.inlineData) {
            newImages[`before_${trans.id}`] = `data:image/png;base64,${beforePart.inlineData.data}`;
          }
        }

        if (!newImages[`after_${trans.id}`]) {
          const afterResp = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: [{ parts: [{ text: trans.prompts.after }] }],
          });
          const afterPart = afterResp.candidates?.[0]?.content?.parts.find(p => p.inlineData);
          if (afterPart?.inlineData) {
            newImages[`after_${trans.id}`] = `data:image/png;base64,${afterPart.inlineData.data}`;
          }
        }
        // Update state incrementally for better UX
        setGeneratedImages({ ...newImages });
      }
    } catch (error) {
      console.error("Error generating images:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    // Automatically trigger generation if images are missing
    const hasMissing = transformations.some(t => !t.before || !t.after);
    if (hasMissing && !isGenerating) {
      generateAllImages();
    }
  }, []);

  return (
    <section data-theme="light" className="py-24 md:py-40 px-6 md:px-12 bg-alabaster overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-gold" />
            <span className="text-[10px] uppercase tracking-[0.5em] text-gold font-bold">The Art of Transformation</span>
            <div className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-espresso leading-tight mb-6">
            The Art of <span className="italic">Transformation</span>
          </h2>
          <p className="text-espresso/60 text-sm max-w-xl mx-auto leading-relaxed">
            Experience the profound impact of our bespoke treatments. Drag the sliders to reveal the journey from essence to radiance.
          </p>
          
          {isGenerating && (
            <div className="mt-8 flex items-center justify-center gap-3 text-espresso/40">
              <div className="w-4 h-4 border-2 border-espresso/20 border-t-espresso animate-spin rounded-full" />
              <span className="text-[10px] uppercase tracking-widest font-bold">Generating Clinical Visuals...</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {transformations.map((item, idx) => (
            <TransformationCard 
              key={idx} 
              before={item.before} 
              after={item.after} 
              title={item.title} 
              duration={item.duration} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Specialists = () => {
  const doctors = [
    {
      name: "Dr. Elena Vance",
      role: "Lead Dermatologist & Aesthetician",
      creds: "MD, Board Certified Dermatology. 15+ years specializing in facial harmony and regenerative skin therapies.",
      img: "https://images.unsplash.com/photo-1559839734-2b71f153678f?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Dr. Julian Thorne",
      role: "Lead Psychiatrist & Therapist",
      creds: "PhD, Clinical Psychology. Expert in integrative mental health, focusing on the intersection of physical and emotional wellness.",
      img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section id="specialists" data-theme="light" className="py-24 md:py-40 px-6 md:px-12 bg-pearl">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl mb-6">Experts in Mind and Body.</h2>
          <p className="max-w-2xl mx-auto text-espresso/60 font-light">
            Our specialists are leaders in their fields, committed to a standard of care that is as empathetic as it is clinical.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {doctors.map((doc, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: idx * 0.2 }}
              className="group relative aspect-[3/4] rounded-3xl overflow-hidden shadow-xl"
            >
              <img src={doc.img} alt={doc.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-10 text-alabaster">
                <h3 className="text-3xl mb-2">{doc.name}</h3>
                <p className="text-alabaster/70 text-sm uppercase tracking-widest mb-4">{doc.role}</p>
              </div>

              <motion.div 
                className="absolute inset-0 glass p-12 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-all duration-500"
              >
                <h3 className="text-2xl text-espresso mb-6">{doc.name}</h3>
                <p className="text-espresso/80 leading-relaxed font-light">{doc.creds}</p>
                <button className="mt-8 text-xs uppercase tracking-widest font-bold text-espresso flex items-center">
                  View Full Profile <ArrowRight size={14} className="ml-2" />
                </button>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialCard: React.FC<{ quote: string, author: string, service: string, avatar: string, rating?: number }> = ({ quote, author, service, avatar, rating = 5 }) => (
  <div className="w-[350px] md:w-[450px] bg-white p-8 rounded-[2.5rem] shadow-sm border border-espresso/5 flex flex-col justify-between h-full mx-4 whitespace-normal relative group">
    <div className="absolute top-8 right-8 text-cashmere/10 group-hover:text-cashmere/20 transition-colors">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21H14.017ZM14.017 21C12.9124 21 12.017 20.1046 12.017 19V15C12.017 12.7909 13.8079 11 16.017 11H17.017C18.1216 11 19.017 10.1046 19.017 9V5C19.017 3.89543 18.1216 3 17.017 3H14.017C12.9124 3 12.017 3.89543 12.017 5V7" stroke="currentColor" strokeWidth="0.5" fill="none"/>
        <path d="M3.017 21L3.017 18C3.017 16.8954 3.91243 16 5.017 16H8.017C9.12157 16 10.017 16.8954 10.017 18V21H3.017ZM3.017 21C1.91243 21 1.017 20.1046 1.017 19V15C1.017 12.7909 2.80787 11 5.017 11H6.017C7.12157 11 8.017 10.1046 8.017 9V5C8.017 3.89543 7.12157 3 6.017 3H3.017C1.91243 3 1.017 3.89543 1.017 5V7" stroke="currentColor" strokeWidth="0.5" fill="none"/>
      </svg>
    </div>
    <div>
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-0.5">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} size={14} className="fill-cashmere text-cashmere" />
          ))}
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-pearl rounded-full border border-cashmere/10">
          <ShieldCheck size={12} className="text-cashmere" />
          <span className="text-[9px] uppercase tracking-widest font-bold text-espresso/60">Verified</span>
        </div>
      </div>
      <p className="text-lg text-espresso/80 font-light leading-relaxed mb-10 italic relative z-10">
        "{quote}"
      </p>
    </div>
    <div className="flex items-center justify-between pt-8 border-t border-espresso/5">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-pearl shadow-sm">
          <img src={avatar} alt={author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-bold text-espresso uppercase tracking-widest">{author}</p>
            <Check size={12} className="text-blue-500 bg-blue-50 rounded-full p-0.5" />
          </div>
          <p className="text-[10px] text-cashmere uppercase tracking-widest mt-0.5">{service}</p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1">
        <div className="flex items-center gap-1.5">
          <svg viewBox="0 0 24 24" className="w-4 h-4">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          <span className="text-[9px] font-bold uppercase tracking-tighter text-espresso/40">Google</span>
        </div>
        <span className="text-[8px] text-espresso/30 uppercase tracking-widest">2 days ago</span>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Sense Skin & Mind Clinic is more than a clinic; it's a transformation. My skin has never looked more natural and radiant, but more importantly, I felt truly heard for the first time.",
      author: "Sarah M.",
      service: "Advanced Aesthetics",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop"
    },
    {
      quote: "The psychiatric support here changed the trajectory of my life. They treated me with a level of dignity and empathy that I hadn't found anywhere else.",
      author: "James L.",
      service: "Integrative Psychiatry",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop"
    },
    {
      quote: "I've visited many clinics in London, but none match the artistic precision and clinical excellence of Sense. The results are subtle yet profound.",
      author: "Elena R.",
      service: "Facial Harmony",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop"
    },
    {
      quote: "A truly holistic approach. Addressing my skin concerns while also working on my stress levels has made a world of difference. Highly recommended.",
      author: "David W.",
      service: "Whole-Self Consultation",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&h=150&auto=format&fit=crop"
    },
    {
      quote: "The team here is exceptional. They don't just provide treatments; they provide a sanctuary for healing and self-discovery.",
      author: "Sophia K.",
      service: "Medical Mental Health",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&h=150&auto=format&fit=crop"
    },
    {
      quote: "Finally a place that understands the connection between mind and body. My skin is glowing and my mind is at peace.",
      author: "Michael B.",
      service: "Dermatology & Therapy",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop"
    }
  ];

  return (
    <section data-theme="light" className="py-24 md:py-40 bg-alabaster overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <span className="text-[10px] uppercase tracking-[0.5em] text-cashmere mb-4 block font-bold">Patient Voices</span>
        <h2 className="text-4xl md:text-6xl font-serif">The Sanctuary Experience.</h2>
      </div>

      <div className="flex flex-col gap-8">
        {/* Row 1 */}
        <div className="flex overflow-hidden select-none">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex flex-shrink-0"
          >
            {testimonials.map((t, i) => (
              <TestimonialCard 
                key={i} 
                quote={t.quote} 
                author={t.author} 
                service={t.service} 
                avatar={t.avatar} 
              />
            ))}
            {testimonials.map((t, i) => (
              <TestimonialCard 
                key={`dup1-${i}`} 
                quote={t.quote} 
                author={t.author} 
                service={t.service} 
                avatar={t.avatar} 
              />
            ))}
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="flex overflow-hidden select-none">
          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{
              duration: 50,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex flex-shrink-0"
          >
            {[...testimonials].reverse().map((t, i) => (
              <TestimonialCard 
                key={i} 
                quote={t.quote} 
                author={t.author} 
                service={t.service} 
                avatar={t.avatar} 
              />
            ))}
            {[...testimonials].reverse().map((t, i) => (
              <TestimonialCard 
                key={`dup2-${i}`} 
                quote={t.quote} 
                author={t.author} 
                service={t.service} 
                avatar={t.avatar} 
              />
            ))}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
        <div className="flex items-center gap-3">
          <Star className="fill-espresso text-espresso" size={20} />
          <span className="text-sm font-bold uppercase tracking-widest">4.9/5 on Google Reviews</span>
        </div>
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-espresso" size={20} />
          <span className="text-sm font-bold uppercase tracking-widest">CQC Regulated Clinic</span>
        </div>
        <div className="flex items-center gap-3">
          <Heart className="text-espresso" size={20} />
          <span className="text-sm font-bold uppercase tracking-widest">1,000+ Verified Transformations</span>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [open, setOpen] = useState(null);
  const faqs = [
    {
      q: "How do I know which aesthetic treatment is right for me?",
      a: "Every journey begins with a comprehensive 60-minute consultation. We use advanced skin analysis and a deep discussion of your goals to curate a plan that respects your natural anatomy."
    },
    {
      q: "Is the counseling completely confidential?",
      a: "Absolutely. We adhere to the highest standards of medical privacy. Your records are encrypted, and our sanctuary is designed with private entrances and exits to ensure your total peace of mind."
    },
    {
      q: "Can I book a joint consultation for skin and mental wellness?",
      a: "Yes. We specialize in 'Whole-Self' consultations where our lead aesthetician and psychiatrist collaborate to address how your internal stress might be impacting your external health."
    }
  ];

  return (
    <section data-theme="light" className="py-24 md:py-40 px-6 md:px-12 bg-pearl">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-6xl mb-16 text-center">Guidance & Clarity.</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-espresso/10">
              <button 
                onClick={() => setOpen(open === idx ? null : idx)}
                className="w-full py-8 flex justify-between items-center text-left group"
              >
                <span className="text-xl md:text-2xl font-serif group-hover:text-cashmere transition-colors">{faq.q}</span>
                <motion.div animate={{ rotate: open === idx ? 180 : 0 }}>
                  <ChevronDown size={24} className="text-cashmere" />
                </motion.div>
              </button>
              <AnimatePresence>
                {open === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-espresso/60 leading-relaxed font-light text-lg">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section data-theme="light" className="py-24 md:py-40 px-6 md:px-12 bg-cashmere/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h2 className="text-5xl md:text-7xl mb-8">Begin Your <br /> <span className="italic">Journey.</span></h2>
          <p className="text-xl text-espresso/70 font-light leading-relaxed mb-12 max-w-md">
            Request a private consultation. We are here to listen, advise, and guide you toward your most harmonious self.
          </p>
          
          <div className="space-y-6 text-espresso/80">
            <div className="flex items-center space-x-4">
              <MapPin size={20} className="text-cashmere" />
              <span className="font-light">12 Sanctuary Grove, Mayfair, London</span>
            </div>
            <div className="flex items-center space-x-4">
              <Phone size={20} className="text-cashmere" />
              <span className="font-light">+44 20 7946 0123</span>
            </div>
            <div className="flex items-center space-x-4">
              <Mail size={20} className="text-cashmere" />
              <span className="font-light">concierge@sense-skinmind.com</span>
            </div>
          </div>
        </div>

        <div className="bg-alabaster p-10 md:p-16 rounded-[2rem] shadow-2xl">
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-espresso/40">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-espresso/10 py-3 focus:outline-none focus:border-cashmere transition-colors font-light" placeholder="E.g. Julianne Moore" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-espresso/40">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-espresso/10 py-3 focus:outline-none focus:border-cashmere transition-colors font-light" placeholder="E.g. julianne@example.com" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-espresso/40">Service Requested</label>
              <select className="w-full bg-transparent border-b border-espresso/10 py-3 focus:outline-none focus:border-cashmere transition-colors font-light appearance-none">
                <option>Advanced Aesthetics</option>
                <option>Skin & Hair Health</option>
                <option>Psychiatry</option>
                <option>Counseling & Therapy</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-espresso/40">Message (Optional)</label>
              <textarea className="w-full bg-transparent border-b border-espresso/10 py-3 focus:outline-none focus:border-cashmere transition-colors font-light resize-none h-24" placeholder="How can we help you?" />
            </div>

            <button className="w-full py-5 bg-espresso text-alabaster text-xs uppercase tracking-[0.3em] font-bold hover:bg-cashmere transition-all duration-500 rounded-xl">
              Request Appointment
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const SocialReels = () => {
  const reels = [
    { 
      id: 1, 
      thumbnail: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2070&auto=format&fit=crop",
      title: "Morning Rituals",
      views: "12.4K"
    },
    { 
      id: 2, 
      thumbnail: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2070&auto=format&fit=crop",
      title: "Skin Transformation",
      views: "45.2K"
    },
    { 
      id: 3, 
      thumbnail: "https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=2073&auto=format&fit=crop",
      title: "Mindful Moments",
      views: "8.9K"
    },
    { 
      id: 4, 
      thumbnail: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop",
      title: "Clinic Tour",
      views: "21.5K"
    }
  ];

  return (
    <section id="social" data-theme="light" className="py-24 md:py-40 px-6 md:px-12 bg-alabaster">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
          <div>
            <span className="text-[10px] uppercase tracking-[0.5em] text-cashmere mb-4 block font-bold">Stay Connected</span>
            <h2 className="text-4xl md:text-6xl font-serif">Social Sanctuary.</h2>
          </div>
          <div className="flex gap-6 mt-8 md:mt-0">
            <Magnetic>
              <a href="#" className="w-14 h-14 rounded-full border border-espresso/10 flex items-center justify-center text-espresso/40 hover:text-cashmere hover:border-cashmere transition-all duration-500 bg-alabaster/50 backdrop-blur-sm shadow-sm">
                <Instagram size={20} />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#" className="w-14 h-14 rounded-full border border-espresso/10 flex items-center justify-center text-espresso/40 hover:text-cashmere hover:border-cashmere transition-all duration-500 bg-alabaster/50 backdrop-blur-sm shadow-sm">
                <Facebook size={20} />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#" className="w-14 h-14 rounded-full border border-espresso/10 flex items-center justify-center text-espresso/40 hover:text-cashmere hover:border-cashmere transition-all duration-500 bg-alabaster/50 backdrop-blur-sm shadow-sm">
                <Youtube size={20} />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {reels.map((reel) => (
            <motion.div 
              key={reel.id}
              whileHover={{ y: -10 }}
              className="relative aspect-[9/16] rounded-[2rem] overflow-hidden group cursor-pointer shadow-xl"
            >
              <img 
                src={reel.thumbnail} 
                alt={reel.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-alabaster">
                  <Play size={24} className="fill-alabaster ml-1" />
                </div>
              </div>

              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-alabaster text-xs font-bold uppercase tracking-widest mb-2">{reel.title}</p>
                <div className="flex items-center gap-2 text-alabaster/60 text-[10px] uppercase tracking-widest">
                  <Play size={10} />
                  <span>{reel.views} views</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Location = () => {
  return (
    <section id="location" data-theme="light" className="py-24 md:py-40 px-6 md:px-12 bg-pearl">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[10px] uppercase tracking-[0.5em] text-cashmere mb-4 block font-bold">Find Us</span>
            <h2 className="text-4xl md:text-6xl mb-8 font-serif">Our Sanctuary.</h2>
            <p className="text-xl font-light text-espresso/70 mb-12 leading-relaxed">
              Located in the heart of the city, our clinic provides a peaceful escape from the urban bustle. Visit us for a consultation in a space designed for your tranquility.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-cashmere mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-widest mb-1">Address</h4>
                  <p className="text-espresso/60 font-light">123 Aesthetic Lane, Wellness District<br />Sanctuary City, SC 54321</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-cashmere mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-widest mb-1">Contact</h4>
                  <p className="text-espresso/60 font-light">+1 (555) 012-3456</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[450px] rounded-3xl overflow-hidden shadow-2xl grayscale-[30%] hover:grayscale-0 transition-all duration-700">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345093747!2d-122.4194154846816!3d37.77492957975948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050c58!2sSan+Francisco%2C+CA!5e0!3m2!1sen!2sus!4v1565243368947!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer data-theme="light" className="py-12 px-6 md:px-12 bg-alabaster border-t border-espresso/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <Logo />
        
        <div className="text-[10px] uppercase tracking-[0.2em] text-espresso/40 font-medium text-center">
          © 2026 Sense Skin & Mind Clinic. All Rights Reserved.
        </div>

        <div className="flex space-x-6">
          <a href="#" className="text-espresso/40 hover:text-cashmere transition-colors">
            <Instagram size={18} />
          </a>
          <a href="#" className="text-espresso/40 hover:text-cashmere transition-colors">
            <Facebook size={18} />
          </a>
          <a href="#" className="text-espresso/40 hover:text-cashmere transition-colors">
            <Youtube size={18} />
          </a>
        </div>

        <div className="flex space-x-8">
          <a href="#" className="text-espresso/40 hover:text-cashmere transition-colors">
            <span className="text-[10px] uppercase tracking-widest font-bold">Privacy Policy</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative bg-gradient-soft min-h-screen">
      <ScrollProgress />
      <div className="noise" />
      <FloatingParticles />
      <CustomCursor />
      <AnimatePresence>
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />
      <BookingFlow isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <ChatBot />
      <FloatingCallButton />
      <OfferPopup />
      
      <main>
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        <section data-theme="light"><FlowerTicker /></section>
        <Philosophy />
        <Pillars />
        <section data-theme="light"><WellnessTicker speed={40} /></section>
        <TreatmentMenu />
        <ArtGallery />
        <section data-theme="light"><WellnessTicker reverse speed={50} /></section>
        <Experience />
        <BeforeAfter />
        <Specialists />
        <section data-theme="light"><WellnessTicker speed={35} /></section>
        <Testimonials />
        <FAQ />
        <SocialReels />
        <Location />
        <Contact />
        <section data-theme="light"><FlowerTicker reverse /></section>
      </main>
      <Footer />
    </div>
  );
}
