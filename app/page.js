"use client";
import React, { useEffect, useState } from 'react';
import { Heart, Globe, Users, HandHeart, ArrowRight, Menu, X, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Sparkles, Target, Zap, Shield } from 'lucide-react';

export default function NGOWebsite() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Scroll animation observer
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.aos').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const programs = [
    {
      icon: <Heart className="w-7 h-7" />,
      title: "Healthcare Access",
      description: "Advanced medical care and health education reaching remote communities globally.",
      gradient: "from-cyan-500 via-blue-500 to-indigo-600",
      stat: "2.1M",
      statLabel: "People Treated"
    },
    {
      icon: <Sparkles className="w-7 h-7" />,
      title: "Digital Education",
      description: "Cutting-edge learning platforms empowering the next generation of leaders.",
      gradient: "from-purple-500 via-pink-500 to-rose-600",
      stat: "450K",
      statLabel: "Students Enrolled"
    },
    {
      icon: <Globe className="w-7 h-7" />,
      title: "Climate Innovation",
      description: "Technology-driven solutions for environmental sustainability and conservation.",
      gradient: "from-emerald-500 via-teal-500 to-cyan-600",
      stat: "180+",
      statLabel: "Green Projects"
    },
    {
      icon: <Zap className="w-7 h-7" />,
      title: "Rapid Response",
      description: "AI-powered disaster relief coordination for immediate humanitarian assistance.",
      gradient: "from-orange-500 via-red-500 to-pink-600",
      stat: "72hrs",
      statLabel: "Response Time"
    }
  ];

  const impactStats = [
    { number: "156", label: "Countries", icon: <Globe className="w-6 h-6" />, color: "from-cyan-500 to-blue-600" },
    { number: "5.2M", label: "Lives Changed", icon: <Heart className="w-6 h-6" />, color: "from-pink-500 to-rose-600" },
    { number: "1,200+", label: "Active Projects", icon: <Target className="w-6 h-6" />, color: "from-purple-500 to-indigo-600" },
    { number: "99.2%", label: "Satisfaction", icon: <Shield className="w-6 h-6" />, color: "from-emerald-500 to-teal-600" }
  ];

  const testimonials = [
    {
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800&q=80",
      name: "Sarah Chen",
      role: "Program Director, Indonesia",
      quote: "The technology and resources provided have revolutionized how we deliver aid to remote villages.",
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
      name: "Marcus Johnson",
      role: "Community Leader, Kenya",
      quote: "Our children now have access to world-class education through innovative digital platforms.",
      gradient: "from-purple-500 to-pink-600"
    },
    {
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80",
      name: "Elena Rodriguez",
      role: "Healthcare Worker, Peru",
      quote: "The medical equipment and training have enabled us to save countless lives in our community.",
      gradient: "from-emerald-500 to-teal-600"
    }
  ];

  return (
    <div className="font-sans antialiased bg-slate-950 text-white overflow-x-hidden">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        body {
          overflow-x: hidden;
          background: #020617;
        }
        
        .font-display {
          font-family: 'Space Grotesk', sans-serif;
        }
        
        .font-body {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        
        /* Animations */
        .aos {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), 
                      transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .aos-animate {
          opacity: 1;
          transform: translateY(0);
        }
        
        .aos-delay-100 { transition-delay: 0.1s; }
        .aos-delay-200 { transition-delay: 0.2s; }
        .aos-delay-300 { transition-delay: 0.3s; }
        .aos-delay-400 { transition-delay: 0.4s; }
        
        /* Glass effect */
        .glass {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .glass-dark {
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        /* Gradient text */
        .gradient-text {
          background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        /* Hover effects */
        .hover-float {
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .hover-float:hover {
          transform: translateY(-10px);
        }
        
        /* Glow effect */
        .glow {
          box-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
        }
        
        .glow:hover {
          box-shadow: 0 0 50px rgba(59, 130, 246, 0.5);
        }
        
        /* Animated gradient border */
        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        .animated-border {
          position: relative;
        }
        
        .animated-border::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: inherit;
          padding: 2px;
          background: linear-gradient(45deg, #06b6d4, #3b82f6, #8b5cf6, #ec4899);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          animation: rotate 3s linear infinite;
        }
        
        /* Shimmer effect */
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        
        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          background-size: 1000px 100%;
          animation: shimmer 3s infinite;
        }
        
        /* Pulse animation */
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
          }
          50% {
            box-shadow: 0 0 40px rgba(59, 130, 246, 0.8);
          }
        }
        
        .pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        
        /* Gradient background */
        .gradient-bg {
          background: radial-gradient(circle at 20% 50%, rgba(6, 182, 212, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 40% 20%, rgba(236, 72, 153, 0.1) 0%, transparent 50%);
        }
        
        /* Mesh gradient */
        .mesh-gradient {
          background: 
            radial-gradient(at 0% 0%, rgba(6, 182, 212, 0.3) 0px, transparent 50%),
            radial-gradient(at 50% 0%, rgba(139, 92, 246, 0.3) 0px, transparent 50%),
            radial-gradient(at 100% 0%, rgba(236, 72, 153, 0.3) 0px, transparent 50%),
            radial-gradient(at 0% 100%, rgba(16, 185, 129, 0.3) 0px, transparent 50%),
            radial-gradient(at 50% 100%, rgba(59, 130, 246, 0.3) 0px, transparent 50%),
            radial-gradient(at 100% 100%, rgba(249, 115, 22, 0.3) 0px, transparent 50%);
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }
        
        ::-webkit-scrollbar-track {
          background: #0f172a;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #06b6d4 0%, #3b82f6 100%);
          border-radius: 5px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #0891b2 0%, #2563eb 100%);
        }
        
        /* Mobile menu animation */
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .slide-down {
          animation: slideDown 0.3s ease-out forwards;
        }
      `}</style>

      {/* Animated background */}
      <div className="fixed inset-0 mesh-gradient pointer-events-none" />

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'glass-dark py-3' : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl blur-lg opacity-50" />
                <div className="relative w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </div>
              <span className="font-display text-xl sm:text-2xl font-bold text-white">
                ImpactNow
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8 font-body">
              {['Mission', 'Impact', 'Programs', 'Stories', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-all duration-300 relative group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
              <button className="relative px-6 py-2.5 rounded-full font-medium text-sm text-white overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10">Join the Movement</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg glass text-white hover:bg-white/10 transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-6 pb-6 space-y-4 font-body slide-down">
              {['Mission', 'Impact', 'Programs', 'Stories', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base font-medium text-gray-300 hover:text-white transition-colors"
                >
                  {item}
                </a>
              ))}
              <button className="w-full px-6 py-3 rounded-full font-medium text-sm text-white bg-gradient-to-r from-cyan-500 to-blue-600">
                Join the Movement
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <div className="aos">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm font-body text-gray-300">Live: 1,247 projects active worldwide</span>
            </div>
          </div>
          
          <div className="aos aos-delay-100">
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              Technology Meets
              <br />
              <span className="gradient-text">Human Compassion</span>
            </h1>
          </div>
          
          <div className="aos aos-delay-200">
            <p className="font-body text-lg sm:text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              AI-powered humanitarian solutions delivering measurable impact across 156 countries
            </p>
          </div>
          
          <div className="aos aos-delay-300 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group relative px-8 py-4 rounded-full font-body font-semibold text-base text-white overflow-hidden w-full sm:w-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600" />
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Start Creating Impact
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="font-body font-semibold text-base px-8 py-4 rounded-full glass text-white hover:bg-white/10 transition-all duration-300 w-full sm:w-auto">
              Watch Demo
            </button>
          </div>

          {/* Stats bar */}
          <div className="aos aos-delay-400 mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {impactStats.map((stat, index) => (
              <div key={index} className="glass rounded-2xl p-6 hover-float glow">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 mx-auto`}>
                  {stat.icon}
                </div>
                <div className="font-display text-3xl font-bold mb-1">{stat.number}</div>
                <div className="font-body text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="aos">
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
                <Target className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-body text-gray-300">Our Mission</span>
              </div>
              
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Redefining Global
                <span className="gradient-text block mt-2">Humanitarian Aid</span>
              </h2>
              
              <p className="font-body text-lg text-gray-400 mb-6 leading-relaxed">
                We leverage cutting-edge technology, data analytics, and AI to deliver humanitarian aid 
                with unprecedented efficiency and transparency.
              </p>
              
              <p className="font-body text-lg text-gray-400 mb-8 leading-relaxed">
                Every decision is data-driven. Every dollar is tracked. Every life saved is measured. 
                This is humanitarian work for the digital age.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="glass rounded-xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-semibold">100%</div>
                    <div className="text-sm text-gray-400">Transparent</div>
                  </div>
                </div>
                
                <div className="glass rounded-xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-display font-semibold">Real-time</div>
                    <div className="text-sm text-gray-400">Impact Data</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="aos aos-delay-200 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative rounded-2xl overflow-hidden group">
                    <img
                      src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80"
                      alt="Mission"
                      className="w-full h-64 object-cover transition-transform group-hover:scale-110 duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="glass rounded-2xl p-6">
                    <div className="font-display text-2xl font-bold mb-1">2.1M+</div>
                    <div className="text-sm text-gray-400">People Impacted Monthly</div>
                  </div>
                </div>
                
                <div className="space-y-4 mt-8">
                  <div className="glass rounded-2xl p-6">
                    <div className="font-display text-2xl font-bold mb-1">98%</div>
                    <div className="text-sm text-gray-400">Fund Efficiency Rate</div>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden group">
                    <img
                      src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&q=80"
                      alt="Mission"
                      className="w-full h-64 object-cover transition-transform group-hover:scale-110 duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 aos">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-body text-gray-300">Our Programs</span>
            </div>
            
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Innovation Meets
              <span className="gradient-text block mt-2">Action</span>
            </h2>
            
            <p className="font-body text-xl text-gray-400 max-w-2xl mx-auto">
              Technology-powered initiatives creating measurable, lasting change
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {programs.map((program, index) => (
              <div
                key={index}
                className={`aos aos-delay-${(index % 2) * 100} group relative`}
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl blur-xl" 
                     style={{ background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
                
                <div className="relative glass rounded-3xl p-8 hover-float">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${program.gradient} flex items-center justify-center text-white mb-6 pulse-glow`}>
                    {program.icon}
                  </div>
                  
                  <h3 className="font-display text-2xl font-bold mb-4">
                    {program.title}
                  </h3>
                  
                  <p className="font-body text-gray-400 leading-relaxed mb-6">
                    {program.description}
                  </p>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-white/10">
                    <div>
                      <div className="font-display text-2xl font-bold gradient-text">{program.stat}</div>
                      <div className="text-sm text-gray-500">{program.statLabel}</div>
                    </div>
                    
                    <button className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:bg-white/10 transition-colors">
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20" />
        
        <div className="relative max-w-5xl mx-auto text-center aos">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Make a
            <span className="gradient-text block mt-2">Measurable Difference?</span>
          </h2>
          
          <p className="font-body text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Join our global network of changemakers using technology to transform lives
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group relative px-8 py-4 rounded-full font-body font-semibold text-base text-white overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Get Started Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            
            <button className="font-body font-semibold text-base px-8 py-4 rounded-full glass text-white hover:bg-white/10 transition-all">
              Schedule a Call
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="stories" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 aos">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
              <Heart className="w-4 h-4 text-pink-400" />
              <span className="text-sm font-body text-gray-300">Impact Stories</span>
            </div>
            
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Real People,
              <span className="gradient-text block mt-2">Real Results</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`aos aos-delay-${index * 100} group`}
              >
                <div className="glass rounded-3xl p-8 hover-float h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`relative w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br ${testimonial.gradient}`}>
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-display font-bold">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">{testimonial.role}</div>
                    </div>
                  </div>
                  
                  <p className="font-body text-gray-300 leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  
                  <div className={`mt-6 h-1 rounded-full bg-gradient-to-r ${testimonial.gradient}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="aos">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Let's Build the
                <span className="gradient-text block mt-2">Future Together</span>
              </h2>
              
              <p className="font-body text-lg text-gray-400 mb-10 leading-relaxed">
                Connect with our team to explore partnership opportunities, volunteer programs, 
                or learn more about our impact.
              </p>

              <div className="space-y-6 mb-10">
                {[
                  { icon: <Mail className="w-5 h-5" />, label: "Email", value: "hello@impactnow.org", gradient: "from-cyan-500 to-blue-600" },
                  { icon: <Phone className="w-5 h-5" />, label: "Phone", value: "+1 (555) 999-0000", gradient: "from-purple-500 to-pink-600" },
                  { icon: <MapPin className="w-5 h-5" />, label: "HQ", value: "San Francisco, CA", gradient: "from-emerald-500 to-teal-600" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-body font-semibold text-sm text-gray-400">{item.label}</div>
                      <div className="font-body text-white">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-12 h-12 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all hover-float"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="aos aos-delay-200">
              <form className="glass rounded-3xl p-8">
                <div className="space-y-6">
                  <div>
                    <label className="font-body font-medium text-sm text-gray-400 block mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all font-body text-white placeholder-gray-500"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label className="font-body font-medium text-sm text-gray-400 block mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all font-body text-white placeholder-gray-500"
                      placeholder="john@company.com"
                    />
                  </div>
                  
                  <div>
                    <label className="font-body font-medium text-sm text-gray-400 block mb-2">
                      Message
                    </label>
                    <textarea
                      rows="5"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all resize-none font-body text-white placeholder-gray-500"
                      placeholder="Tell us about your interest..."
                    />
                  </div>

                  <button className="group relative w-full px-8 py-4 rounded-full font-body font-semibold text-white overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600" />
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Send Message
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl blur-lg opacity-50" />
                  <div className="relative w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                </div>
                <span className="font-display text-xl font-bold">ImpactNow</span>
              </div>
              <p className="font-body text-sm text-gray-400 leading-relaxed">
                Technology-powered humanitarian solutions for the digital age.
              </p>
            </div>

            {[
              {
                title: "Company",
                links: ["About", "Careers", "Press", "Blog"]
              },
              {
                title: "Programs",
                links: ["Healthcare", "Education", "Climate", "Emergency"]
              },
              {
                title: "Resources",
                links: ["Documentation", "API", "Partners", "Support"]
              }
            ].map((column, index) => (
              <div key={index}>
                <h3 className="font-body font-bold mb-6">{column.title}</h3>
                <ul className="space-y-3">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href="#" className="font-body text-sm text-gray-400 hover:text-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-gray-400 text-sm">
              © 2024 ImpactNow. Transforming humanitarian aid through technology.
            </p>
            <div className="flex gap-6 font-body text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}