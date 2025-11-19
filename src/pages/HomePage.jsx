import React from 'react';      
import { motion } from 'framer-motion';      
import Footer  from "../components/Footer";      
import { MapPin, Calendar, CreditCard } from 'lucide-react';      

import FeedbackCard from '../components/ui/feedback-card';      
import SuggestionBox from "../components/smartSuggestion";   
 
      

const HomePage = () => {      

  // ✅ ADDED: function required for SuggestionBox
  function handleClaim(slotId) {
    console.log("Claimed slot:", slotId);
  }

  const features = [      
    {      
      icon: MapPin,      
      title: "Real-Time Map",      
      description: "View live availability of parking spots in your area with our interactive, GPS-enabled map system.",      
      gradient: "from-blue-500 to-cyan-500"      
    },      
    {      
      icon: Calendar,      
      title: "Smart Booking",      
      description: "Reserve your parking spot in seconds with our intelligent booking system and automated confirmations.",      
      gradient: "from-purple-500 to-pink-500"      
    },      
    {      
      icon: CreditCard,      
      title: "Seamless Payment",      
      description: "Secure, fast checkout with multiple payment options. Pay via card, wallet, or subscription plans.",      
      gradient: "from-yellow-400 to-orange-500"      
    }      
  ];      

  const testimonials = [      
    {      
      name: "Alex Johnson",      
      role: "Daily Commuter",      
      quote: "SmartPark has completely transformed my daily commute. I save at least 20 minutes every day by pre-booking my parking spot.",      
      rating: 5,      
      timeAgo: "1 week ago"      
    },      
    {      
      name: "Sarah Williams",      
      role: "Business Owner",      
      quote: "As a small business owner, I rely on SmartPark for client meetings. The reliability and ease of use is exceptional.",      
      rating: 5,      
      timeAgo: "3 days ago"      
    },      
    {      
      name: "Michael Chen",      
      role: "Tech Professional",      
      quote: "The mobile app is incredibly intuitive. The real-time updates and seamless payment system make parking stress-free.",      
      rating: 4.5,      
      timeAgo: "2 weeks ago"      
    }      
  ];      

  return (      
    <div className="min-h-screen w-full relative" style={{ minHeight: '100vh', width: '100%', position: 'relative' }}>      

      {/* Deep Navy Blue Background - Professional Look */}      
      <div      
        className="absolute inset-0 z-0"      
        style={{      
          position: 'absolute',      
          inset: 0,      
          zIndex: 0,      
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",      
        }}      
      />      

      {/* Content Container */}      
      <div className="relative z-10" style={{ position: 'relative', zIndex: 10 }}>      

        {/* Hero Section - Futuristic with Glassmorphism */}      
        <section       
          className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"      
          style={{      
            minHeight: '90vh',      
            position: 'relative',      
            display: 'flex',      
            alignItems: 'center',      
            justifyContent: 'center',      
            overflow: 'hidden'      
          }}      
        >      

          {/* Animated Background Elements */}      
          <div className="absolute inset-0 overflow-hidden" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>      
            <div       
              className="absolute w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse"      
              style={{      
                position: 'absolute',      
                width: '24rem',      
                height: '24rem',      
                backgroundColor: 'rgba(255, 152, 0, 0.15)',      
                borderRadius: '9999px',      
                filter: 'blur(80px)',      
                top: '-12rem',      
                left: '-12rem',      
                animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'      
              }}      
            ></div>      
            <div       
              className="absolute w-96 h-96 bg-blue-400/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse"       
              style={{       
                position: 'absolute',      
                width: '24rem',      
                height: '2424rem',      
                backgroundColor: 'rgba(71, 163, 243, 0.15)',      
                borderRadius: '9999px',      
                filter: 'blur(80px)',      
                bottom: '-12rem',      
                right: '-12rem',      
                animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',      
                animationDelay: '1s'      
              }}      
            ></div>      
            <div       
              className="absolute w-64 h-64 bg-purple-400/20 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse"       
              style={{       
                position: 'absolute',      
                width: '16rem',      
                height: '16rem',      
                backgroundColor: 'rgba(16, 185, 129, 0.15)',      
                borderRadius: '9999px',      
                filter: 'blur(80px)',      
                top: '50%',      
                left: '50%',      
                transform: 'translate(-50%, -50%)',      
                animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',      
                animationDelay: '2s'      
              }}      
            ></div>      
          </div>      

          {/* Glassmorphism Overlay */}      
          <div       
            className="absolute inset-0 bg-white/5 backdrop-blur-sm"      
            style={{      
              position: 'absolute',      
              inset: 0,      
              backgroundColor: 'rgba(255, 255, 255, 0.05)',      
              backdropFilter: 'blur(4px)'      
            }}      
          ></div> 
               

          {/* Hero Content */}      
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center" style={{ position: 'relative', zIndex: 10, maxWidth: '80rem', margin: '0 auto', padding: '5rem 1.5rem', textAlign: 'center' }}>      

            <motion.div      
              initial={{ opacity: 0, y: 30 }}      
              animate={{ opacity: 1, y: 0 }}      
              transition={{ duration: 0.8 }}      
            >      

              <motion.div      
                initial={{ scale: 0.9, opacity: 0 }}      
                animate={{ scale: 1, opacity: 1 }}      
                transition={{ duration: 0.6, delay: 0.2 }}      
                className="inline-block mb-6 px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-yellow-400 font-semibold text-sm"      
                style={{      
                  display: 'inline-block',      
                  marginBottom: '1.5rem',      
                  padding: '0.5rem 1.5rem',      
                  backgroundColor: 'rgba(71, 163, 243, 0.2)',      
                  backdropFilter: 'blur(12px)',      
                  border: '2px solid rgba(71, 163, 243, 0.4)',      
                  borderRadius: '9999px',      
                  color: '#47a3f3',      
                  fontWeight: 600,      
                  fontSize: '0.875rem',      
                  textShadow: '0 0 20px rgba(71, 163, 243, 0.5)'      
                }}      
              >      
                     
              </motion.div>      

              <motion.h1       
                className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight"      
                initial={{ opacity: 0, y: 30 }}      
                animate={{ opacity: 1, y: 0 }}      
                transition={{ duration: 0.8, delay: 0.3 }}      
                style={{      
                  fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',      
                  fontWeight: 800,      
                  color: '#47a3f3',      
                  marginBottom: '1.5rem',      
                  lineHeight: 1.2,      
                  textShadow: '0 0 30px rgba(71, 163, 243, 0.5)'      
                }}      
              >      
                Find & Book Parking Spots Instantly      
              </motion.h1>      

              <motion.p       
                className="text-xl text-blue-100 max-w-2xl mx-auto mb-8"      
                initial={{ opacity: 0, y: 20 }}      
                animate={{ opacity: 1, y: 0 }}      
                transition={{ duration: 0.6, delay: 0.4 }}      
                style={{      
                  fontSize: '1.25rem',      
                  color: 'rgba(147, 197, 253, 0.9)',      
                  maxWidth: '42rem',      
                  margin: '0 auto 2rem',      
                  lineHeight: 1.6      
                }}      
              >      
                Reserve your perfect parking spot with our . Save time, reduce stress, and enjoy seamless parking experiences in cities worldwide.      
              </motion.p>      

              <motion.div      
                className="flex flex-col sm:flex-row justify-center gap-4"      
                initial={{ opacity: 0, y: 20 }}      
                animate={{ opacity: 1, y: 0 }}      
                transition={{ duration: 0.6, delay: 0.5 }}      
              >      
                <motion.button      
                  className="px-8 py-4 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"      
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)' }}      
                  whileTap={{ scale: 0.95 }}      
                  style={{      
                    padding: '1rem 2rem',      
                    borderRadius: '0.75rem',      
                    fontWeight: 700,      
                    fontSize: '1.125rem',      
                    color: 'white',      
                    background: 'linear-gradient(to right, #2563eb, #7c3aed)',      
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',      
                    transition: 'all 0.3s ease'      
                  }}      
                >      
                  Find Parking Now      
                </motion.button>      
                <motion.button      
                  className="px-8 py-4 rounded-xl font-bold text-lg text-blue-700 bg-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105"      
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)' }}      
                  whileTap={{ scale: 0.95 }}      
                  style={{      
                    padding: '1rem 2rem',      
                    borderRadius: '0.75rem',      
                    fontWeight: 700,      
                    fontSize: '1.125rem',      
                    color: '#1d4ed8',      
                    backgroundColor: 'white',      
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',      
                    transition: 'all 0.3s ease'      
                  }}      
                >      
                  Watch Demo      
                </motion.button>      
              </motion.div>      
            </motion.div>      

          </div>      
        </section>      

        {/* ✅ ADDED SuggestionBox Section (Nothing else touched) */}
        <div style={{ padding: "40px 20px" }}>
       
       <div
  className="suggestion-box"
  style={{
    background: "rgba(0, 0, 0, 0.96)",   // Black + semi–transparent
    backdropFilter: "blur(6px)",        // Soft blur behind card
    padding: "25px",
    borderRadius: "16px",
    color: "white",                     // Text readable
    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
  }}
></div>
  {/* Background Image */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundImage: `url('/Smart_card.jpg')`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      filter: "blur(5px) brightness(0.7)",
      zIndex: 0,
    }}
  ></div>

  {/* Actual content (SuggestionBox stays clean) */}
  <div  style={{
      background: "rgba(0, 0, 0, 0.41)",  // black + readable
      backdropFilter: "blur(50px)",        // soft glass blur
      padding: "25px",
      borderRadius: "16px",
      color: "white",
      boxShadow: "0 4px 25px rgba(0,0,0,0.35)",
    }}
>
   
    
  
    <SuggestionBox onSlotClaim={handleClaim} />
  </div>
</div>
        

        {/* Features Section - Emerald Green Gradient Background */}      
        <section className="py-24 px-6" style={{ background: 'linear-gradient(135deg, #e6faf0 0%, #b3f0d4 100%)' }}>      
          <div className="max-w-7xl mx-auto">      
            <motion.div      
              initial={{ opacity: 0, y: 20 }}      
              whileInView={{ opacity: 1, y: 0 }}      
              viewport={{ once: true }}      
              transition={{ duration: 0.6 }}      
              className="text-center mb-16 p-8 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 dark:from-blue-500/20 dark:via-purple-500/20 dark:to-pink-500/20 rounded-3xl backdrop-blur-sm border border-blue-200/30 dark:border-blue-400/30 shadow-xl"      
              style={{      
                background: 'linear-gradient(135deg, rgba(237, 243, 241, 1) 0%, rgba(247, 250, 252, 0.97) 100%)',      
                borderColor: 'rgba(255, 255, 255, 1)'      
              }}      
            >      
              <h2 className="text-4xl md:text-5xl font-extrabold mb-4" style={{      
                background: 'linear-gradient(135deg, #0967d2 0%, #10b981 100%)',      
                WebkitBackgroundClip: 'text',      
                WebkitTextFillColor: 'transparent',      
                backgroundClip: 'text'      
              }}>      
                Why Choose SmartPark?      
              </h2>      
              <p className="text-xl text-white dark:text-white max-w-2xl mx-auto
" style={{ color: '' }}>      
                Everything you need for a seamless parking experience      
              </p>      
            </motion.div>      

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">      
              {features.map((feature, index) => {      
                const Icon = feature.icon;      
                return (      
                  <motion.div      
                    key={index}      
                    initial={{ opacity: 0, y: 30 }}      
                    whileInView={{ opacity: 1, y: 0 }}      
                    viewport={{ once: true }}      
                    transition={{ duration: 0.5, delay: index * 0.1 }}      
                    whileHover={{ y: -10, scale: 1.02 }}      
                    className="group"      
                  >      
                    <div className="relative h-full p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden">      

                      <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>      

                      <div className="relative">      
                        <div className={`inline-flex p-4 bg-gradient-to-br ${feature.gradient} rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>      
                          <Icon className="w-8 h-8 text-white" />      
                        </div>      
                      </div>      

                      <h3 className="relative mt-6 text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">      
                        {feature.title}      
                      </h3>      
                      <p className="relative mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">      
                        {feature.description}      
                      </p>      

                      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-tl-full transform translate-x-16 translate-y-16 group-hover:translate-x-8 group-hover:translate-y-8 transition-transform duration-500"></div>      
                    </div>      
                  </motion.div>      
                );      
              })}      
            </div>      
          </div>      
        </section>      

        {/* Testimonials Section */}      
        <section className="py-24 px-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">      
          <div className="max-w-7xl mx-auto">      
            <motion.div      
              initial={{ opacity: 0, y: 20 }}      
              whileInView={{ opacity: 1, y: 0 }}      
              viewport={{ once: true }}      
              transition={{ duration: 0.6 }}      
              className="text-center mb-16"      
            >      
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">      
                What Our Users Say      
              </h2>      
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">      
                Don't just take our word for it. Here's what our community has to say about SmartPark.      
              </p>      
            </motion.div>      

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">      
              {testimonials.map((testimonial, index) => (      
                <motion.div      
                  key={index}      
                  initial={{ opacity: 0, y: 30 }}      
                  whileInView={{ opacity: 1, y: 0 }}      
                  viewport={{ once: true }}      
                  transition={{ duration: 0.5, delay: index * 0.1 }}      
                >      
                  <FeedbackCard {...testimonial} />      
                </motion.div>      
              ))}      
            </div>      
          </div>      
        </section>      

        {/* Footer */}      
        <Footer/>      
      </div>      
    </div>      
  );      
};      

export default HomePage;

