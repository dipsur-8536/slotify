```jsx
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
            /&gt;
          &lt;/div&gt;

          &lt;div className="form-group"&gt;
            &lt;label&gt;Email&lt;/label&gt;
            &lt;input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            /&gt;
          &lt;/div&gt;

          &lt;div className="form-group"&gt;
            &lt;label&gt;Password&lt;/label&gt;
            &lt;input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter password"
            /&gt;
          &lt;/div&gt;

          &lt;div className="form-group"&gt;
            &lt;label&gt;Confirm Password&lt;/label&gt;
            &lt;input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              placeholder="Confirm password"
            /&gt;
          &lt;/div&gt;

          &lt;motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="auth-btn"
          &gt;
            Sign Up
          &lt;/motion.button&gt;

          &lt;p className="auth-switch"&gt;
            Already have an account?{" "}
            &lt;span onClick={() =&gt; navigate("/login")}&gt;Login&lt;/span&gt;
          &lt;/p&gt;
        &lt;/form&gt;
      &lt;/motion.div&gt;
    &lt;/motion.div&gt;
  );
};

export default Signup;
```

**Functionality:**
- Collects user registration information including name, email, and password
- Validates password confirmation
- Uses React Router for navigation between login and signup pages
- Implements Framer Motion for smooth animations
- Uses custom CSS for styling

**Purpose:**
This component handles new user registration by collecting and validating account information.

### SkeletonDemoPage.jsx

A demonstration page for skeleton loading components.

```jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Skeleton } from '@/components/ui/skeleton';

const SkeletonDemoPage = () =&gt; {
  return (
    &lt;div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12"&gt;
      &lt;div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"&gt;
        &lt;motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        &gt;
          &lt;h1 className="text-3xl font-bold text-gray-900 dark:text-white"&gt;Skeleton Loading Demo&lt;/h1&gt;
          &lt;p className="mt-2 text-gray-600 dark:text-gray-400"&gt;
            Examples of how to use the Skeleton component for loading states
          &lt;/p&gt;
        &lt;/motion.div&gt;

        &lt;div className="grid grid-cols-1 lg:grid-cols-2 gap-8"&gt;
          {/* Card Example */}
          &lt;motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          &gt;
            &lt;h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4"&gt;Card Loading&lt;/h2&gt;
            &lt;div className="space-y-4"&gt;
              &lt;Skeleton className="h-6 w-3/4" /&gt;
              &lt;Skeleton className="h-4 w-full" /&gt;
              &lt;Skeleton className="h-4 w-5/6" /&gt;
              &lt;div className="flex items-center space-x-2 pt-4"&gt;
                &lt;Skeleton className="h-10 w-10 rounded-full" /&gt;
                &lt;div className="space-y-2"&gt;
                  &lt;Skeleton className="h-3 w-20" /&gt;
                  &lt;Skeleton className="h-3 w-16" /&gt;
                &lt;/div&gt;
              &lt;/div&gt;
            &lt;/div&gt;
          &lt;/motion.div&gt;

          {/* List Example */}
          &lt;motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          &gt;
            &lt;h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4"&gt;List Items&lt;/h2&gt;
            &lt;div className="space-y-4"&gt;
              {[...Array(4)].map((_, i) =&gt; (
                &lt;div key={i} className="flex items-center space-x-4"&gt;
                  &lt;Skeleton className="h-12 w-12 rounded-full" /&gt;
                  &lt;div className="flex-1 space-y-2"&gt;
                    &lt;Skeleton className="h-4 w-3/4" /&gt;
                    &lt;Skeleton className="h-3 w-1/2" /&gt;
                  &lt;/div&gt;
                &lt;/div&gt;
              ))}
            &lt;/div&gt;
          &lt;/motion.div&gt;

          {/* Form Example */}
          &lt;motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg lg:col-span-2"
          &gt;
            &lt;h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4"&gt;Form Loading&lt;/h2&gt;
            &lt;div className="grid grid-cols-1 md:grid-cols-2 gap-6"&gt;
              &lt;div className="space-y-4"&gt;
                &lt;div&gt;
                  &lt;Skeleton className="h-3 w-20 mb-2" /&gt;
                  &lt;Skeleton className="h-10 w-full rounded-lg" /&gt;
                &lt;/div&gt;
                &lt;div&gt;
                  &lt;Skeleton className="h-3 w-24 mb-2" /&gt;
                  &lt;Skeleton className="h-10 w-full rounded-lg" /&gt;
                &lt;/div&gt;
              &lt;/div&gt;
              &lt;div className="space-y-4"&gt;
                &lt;div&gt;
                  &lt;Skeleton className="h-3 w-20 mb-2" /&gt;
                  &lt;Skeleton className="h-24 w-full rounded-lg" /&gt;
                &lt;/div&gt;
                &lt;div className="pt-4"&gt;
                  &lt;Skeleton className="h-10 w-32 rounded-lg" /&gt;
                &lt;/div&gt;
              &lt;/div&gt;
            &lt;/div&gt;
          &lt;/motion.div&gt;

          {/* Data Table Example */}
          &lt;motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg lg:col-span-2"
          &gt;
            &lt;h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4"&gt;Data Table&lt;/h2&gt;
            &lt;div className="space-y-4"&gt;
              {/* Table header */}
              &lt;div className="grid grid-cols-4 gap-4 pb-2 border-b border-gray-200 dark:border-gray-700"&gt;
                &lt;Skeleton className="h-4 w-3/4" /&gt;
                &lt;Skeleton className="h-4 w-1/2" /&gt;
                &lt;Skeleton className="h-4 w-2/3" /&gt;
                &lt;Skeleton className="h-4 w-1/3" /&gt;
              &lt;/div&gt;
              
              {/* Table rows */}
              {[...Array(5)].map((_, i) =&gt; (
                &lt;div key={i} className="grid grid-cols-4 gap-4 py-3 border-b border-gray-100 dark:border-gray-800"&gt;
                  &lt;Skeleton className="h-4 w-3/4" /&gt;
                  &lt;Skeleton className="h-4 w-1/2" /&gt;
                  &lt;Skeleton className="h-4 w-2/3" /&gt;
                  &lt;Skeleton className="h-4 w-1/3" /&gt;
                &lt;/div&gt;
              ))}
            &lt;/div&gt;
          &lt;/motion.div&gt;
        &lt;/div&gt;
      &lt;/div&gt;
    &lt;/div&gt;
  );
};

export default SkeletonDemoPage;
```

**Functionality:**
- Demonstrates various uses of the [Skeleton](file:///c:/Park_Zen-main/src/components/ui/skeleton.jsx#L4-L10) component for loading states
- Shows examples for cards, lists, forms, and data tables
- Uses Framer Motion for smooth animations
- Implements responsive grid layout

**Purpose:**
This component serves as a demonstration page for skeleton loading components, showing how they can be used in different contexts.

## Reusable Components

### AnimatedCard.jsx

A reusable card component with animation effects.

```jsx
import React from 'react';
import { motion } from 'framer-motion';

const AnimatedCard = ({ 
  children, 
  className = '', 
  glass = false,
  delay = 0,
  ...props 
}) =&gt; {
  const baseClasses = 'rounded-2xl overflow-hidden';
  const styleClasses = glass 
    ? 'glass backdrop-blur-sm' 
    : 'bg-white dark:bg-gray-800 shadow-md';
  
  const classes = `${baseClasses} ${styleClasses} ${className}`;
  
  return (
    &lt;motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={classes}
      {...props}
    &gt;
      {children}
    &lt;/motion.div&gt;
  );
};

export default AnimatedCard;
```

**Functionality:**
- Provides a card container with smooth entrance animations
- Supports glassmorphism effect through the glass prop
- Implements hover animations for interactive feedback
- Allows customization through className and other props

**Purpose:**
This component provides a reusable card container with consistent animations and styling options.

### MotionButton.jsx

A button component with motion animations.

```jsx
import React from 'react';
import { motion } from 'framer-motion';

const MotionButton = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon, 
  disabled = false, 
  className = '', 
  ...props 
}) =&gt; {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-gray-900';
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md',
    secondary: 'bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300',
    danger: 'bg-red-600 text-white',
    ghost: 'text-gray-700 dark:text-gray-300'
  };
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };
  
  const disabledClasses = 'opacity-50 cursor-not-allowed';
  
  const classes = [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    disabled ? disabledClasses : '',
    className
  ].join(' ');
  
  return (
    &lt;motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={classes}
      disabled={disabled}
      {...props}
    &gt;
      {icon && &lt;span className="mr-2"&gt;{icon}&lt;/span&gt;}
      {children}
    &lt;/motion.button&gt;
  );
};

export default MotionButton;
```

**Functionality:**
- Provides a button with hover and tap animations
- Supports multiple variants (primary, secondary, danger, ghost)
- Offers different sizes (sm, md, lg)
- Handles disabled state appropriately
- Allows adding icons to buttons

**Purpose:**
This component provides a consistent, animated button implementation that can be used throughout the application.

### LoadingSpinner.jsx

A loading spinner component with gradient animation.

```jsx
import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = ({ size = 'md', className = '' }) =&gt; {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };

  return (
    &lt;motion.div
      className={`inline-block ${sizeClasses[size]} ${className}`}
      animate={{ rotate: 360 }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: "linear"
      }}
    &gt;
      &lt;svg className="h-full w-full" viewBox="0 0 24 24"&gt;
        &lt;defs&gt;
          &lt;linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%"&gt;
            &lt;stop offset="0%" stopColor="#2563EB" /&gt;
            &lt;stop offset="50%" stopColor="#7C3AED" /&gt;
            &lt;stop offset="100%" stopColor="#4F46E5" /&gt;
          &lt;/linearGradient&gt;
        &lt;/defs&gt;
        &lt;circle
          cx="12"
          cy="12"
          r="10"
          stroke="url(#gradient)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="60"
          strokeDashoffset="15"
        /&gt;
      &lt;/svg&gt;
    &lt;/motion.div&gt;
  );
};

export default LoadingSpinner;
```

**Functionality:**
- Displays a rotating spinner with gradient colors
- Supports three sizes (sm, md, lg)
- Uses Framer Motion for continuous rotation animation
- Implements SVG with gradient stroke for visual appeal

**Purpose:**
This component provides a visually appealing loading indicator that can be used throughout the application.

### SuccessCheckmark.jsx

A success checkmark animation component.

```jsx
import React from 'react';
import { motion } from 'framer-motion';

const SuccessCheckmark = ({ className = '' }) =&gt; {
  return (
    &lt;motion.div
      className={`flex items-center justify-center ${className}`}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 20,
        delay: 0.2
      }}
    &gt;
      &lt;motion.svg
        className="h-16 w-16"
        viewBox="0 0 24 24"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: 0.5,
          delay: 0.5
        }}
      &gt;
        &lt;motion.path
          d="M5 13l4 4L19 7"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        /&gt;
        &lt;defs&gt;
          &lt;linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%"&gt;
            &lt;stop offset="0%" stopColor="#2563EB" /&gt;
            &lt;stop offset="100%" stopColor="#7C3AED" /&gt;
          &lt;/linearGradient&gt;
        &lt;/defs&gt;
      &lt;/motion.svg&gt;
    &lt;/motion.div&gt;
  );
};

export default SuccessCheckmark;
```

**Functionality:**
- Displays an animated checkmark for success states
- Uses spring animation for the container scaling
- Animates the path drawing for the checkmark
- Implements gradient colors for visual appeal

**Purpose:**
This component provides a visually satisfying success indicator that can be used in confirmation dialogs and success messages.

### Footer.jsx

A responsive footer component with social links and navigation.

```jsx
import React from "react";
import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Instagram, Car } from "lucide-react";

const Footer = () =&gt; {
  const sections = {
    Product: ["Features", "Pricing", "Locations", "Download App"],
    Company: ["About", "Blog", "Careers", "Contact"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
  };

  const socialLinks = [
    { icon: Facebook, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Instagram, href: "#" },
  ];

  return (
    &lt;footer className="py-14 relative overflow-hidden bg-gradient-to-br from-[#eef7ff] via-[#f1faff] to-[#ffffff]"&gt;
      
      {/* Soft glow effect */}
      &lt;div className="absolute inset-0 bg-gradient-to-tr from-cyan-300/30 via-blue-300/20 to-purple-300/30 blur-[120px]"&gt;&lt;/div&gt;

      &lt;div className="max-w-7xl mx-auto px-6 lg:px-20 relative z-10"&gt;

        {/* Glass Container */}
        &lt;motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="backdrop-blur-xl bg-white/60 border border-white/80 shadow-lg shadow-cyan-300/20 rounded-2xl p-10"
        &gt;

          {/* Horizontal Layout */}
          &lt;div className="flex flex-col lg:flex-row justify-between gap-14"&gt;

            {/* Brand */}
            &lt;div className="lg:w-1/3"&gt;
              &lt;div className="flex items-center space-x-3 mb-5"&gt;
                &lt;div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center"&gt;
                  &lt;Car className="text-white w-6 h-6" /&gt;
                &lt;/div&gt;
                &lt;h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent"&gt;
                  SmartPark
                &lt;/h2&gt;
              &lt;/div&gt;

              &lt;p className="text-gray-600 mb-6"&gt;
                Intelligent Parking Solutions for Smart Cities.
              &lt;/p&gt;

              {/* Social Icons */}
              &lt;div className="flex space-x-4"&gt;
                {socialLinks.map((item, i) =&gt; {
                  const Icon = item.icon;
                  return (
                    &lt;motion.a
                      key={i}
                      href={item.href}
                      whileHover={{ scale: 1.15, y: -3 }}
                      className="w-10 h-10 backdrop-blur-xl bg-white/50 border border-cyan-400/30 rounded-lg flex justify-center items-center hover:bg-cyan-100 transition"
                    &gt;
                      &lt;Icon className="w-5 h-5 text-gray-700" /&gt;
                    &lt;/motion.a&gt;
                  );
                })}
              &lt;/div&gt;
            &lt;/div&gt;

            {/* Link Columns */}
            &lt;div className="flex justify-between w-full lg:w-2/3 gap-10"&gt;
              {Object.entries(sections).map(([title, links], index) =&gt; (
                &lt;div key={index} className="space-y-4"&gt;
                  &lt;h4 className="text-gray-800 font-semibold text-lg border-b border-cyan-400/40 pb-1"&gt;
                    {title}
                  &lt;/h4&gt;

                  &lt;ul className="space-y-2"&gt;
                    {links.map((link, i) =&gt; (
                      &lt;motion.li key={i} whileHover={{ x: 4 }}&gt;
                        &lt;a
                          href="#"
                          className="text-gray-600 hover:text-cyan-500 transition"
                        &gt;
                          {link}
                        &lt;/a&gt;
                      &lt;/motion.li&gt;
                    ))}
                  &lt;/ul&gt;
                &lt;/div&gt;
              ))}
            &lt;/div&gt;
          &lt;/div&gt;

          {/* Bottom Strip */}
          &lt;div className="pt-8 mt-10 border-t border-gray-300 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm"&gt;
            &lt;p&gt;©️ SmartPark 2025 · All Rights Reserved&lt;/p&gt;
            &lt;div className="flex space-x-6 mt-4 md:mt-0"&gt;
              &lt;a href="#" className="hover:text-cyan-500"&gt;Privacy&lt;/a&gt;
              &lt;a href="#" className="hover:text-cyan-500"&gt;Terms&lt;/a&gt;
              &lt;a href="#" className="hover:text-cyan-500"&gt;Cookies&lt;/a&gt;
            &lt;/div&gt;
          &lt;/div&gt;

        &lt;/motion.div&gt;
      &lt;/div&gt;
    &lt;/footer&gt;
  );
};

export default Footer;
```

**Functionality:**
- Displays company information and navigation links
- Includes social media icons with hover animations
- Implements responsive layout for different screen sizes
- Uses gradient backgrounds and glassmorphism effects
- Provides copyright and legal information

**Purpose:**
This component provides a consistent footer across all pages with navigation links, social media connections, and legal information.

## Smart Suggestion Components

### SuggestionBox.jsx

A component that provides AI-powered parking spot suggestions based on user preferences.

```jsx
import React, { useEffect, useState } from "react";
import defaultSlots from "./slots.json";
import { loadSlots, saveSlots, suggestSlot } from "./utils";
import PreferencesForm from "./PreferencesForm";

export default function SuggestionBox({ onSlotClaim }) {
  const [slots, setSlots] = useState([]);
  const [prefs, setPrefs] = useState({
    ev: false, nearExit: false, shade: false, compact: false,
    strongEv: false
  });
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() =&gt; {
    const loaded = loadSlots(defaultSlots);
    setSlots(loaded);
  }, []);

  useEffect(() =&gt; {
    saveSlots(slots);
  }, [slots]);

  function handleSuggest() {
    setMessage("");
    const strong = [];
    if (prefs.strongEv && prefs.ev) strong.push("ev");

    const optional = [];
    if (prefs.nearExit) optional.push("nearExit");
    if (prefs.shade) optional.push("shade");
    if (prefs.compact) optional.push("compact");
    if (prefs.ev && !prefs.strongEv) optional.push("ev");

    const slot = suggestSlot(slots, strong, optional);
    if (!slot) {
      setResult(null);
      setMessage("No empty slots available.");
      return;
    }
    setResult(slot);
    setMessage(`Suggested: ${slot.label}`);
  }

  function claimSlot(slotId) {
    const updated = slots.map(s =&gt; s.id === slotId ? { ...s, status: "reserved" } : s);
    setSlots(updated);
    setMessage("Slot reserved locally.");
    if (onSlotClaim) onSlotClaim(slotId);
  }

  const preview = slots.slice(0,6);

  return (
    &lt;div className="container"&gt;
      &lt;div className="card"&gt;
        &lt;div className="left"&gt;
          &lt;h2&gt;Smart Slot Suggestion&lt;/h2&gt;
          &lt;p className="muted"&gt;Quickly find the best slot according to your needs. Local only.&lt;/p&gt;

          &lt;div style={{ marginTop: 12 }}&gt;
            &lt;PreferencesForm prefs={prefs} setPrefs={setPrefs} onSuggest={handleSuggest} /&gt;
          &lt;/div&gt;

          &lt;div className="result"&gt;
            { result ? (
              &lt;&gt;
                &lt;div className="slot-pill"&gt;{result.label}&lt;/div&gt;
                &lt;div style={{ marginTop:8 }}&gt;
                  &lt;button className="claim" onClick={() =&gt; claimSlot(result.id)}&gt;Reserve&lt;/button&gt;
                &lt;/div&gt;
              &lt;/&gt;
            ) : (
              &lt;div className="no-result"&gt;{message || "Choose preferences then hit Suggest."}&lt;/div&gt;
            )}
          &lt;/div&gt;
        &lt;/div&gt;

        &lt;div className="right"&gt;
          &lt;div className="preview-title"&gt;Slots preview&lt;/div&gt;
          &lt;div className="preview-grid"&gt;
            {preview.map(s =&gt; (
              &lt;div key={s.id} className={`slot small ${s.status}`}&gt;
                &lt;div className="label"&gt;{s.label}&lt;/div&gt;
                &lt;div className="t"&gt;{s.tags.join(", ")}&lt;/div&gt;
              &lt;/div&gt;
            ))}
          &lt;/div&gt;
        &lt;/div&gt;
      &lt;/div&gt;

      &lt;style&gt;{`
        .container { padding: 18px; max-width: 980px; margin: 20px auto; }
        .card { display:flex; gap:18px; background: linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02)); border-radius: 14px; padding: 18px; box-shadow: 0 10px 30px rgba(0,0,0,0.45); color: #fff; backdrop-filter: blur(6px); }
        .left{ flex:2; }
        .right{ width: 240px; }
        h2{ margin:0 0 6px 0; font-size:20px; }
        .muted{ color: rgba(255,255,255,0.75); font-size:13px; margin:0; }
        .result{ margin-top:14px; }
        .slot-pill{ display:inline-block; background: rgba(0,0,0,0.45); padding:10px 14px; border-radius:10px; font-weight:700; letter-spacing:0.6px; }
        .claim{ margin-top:6px; padding:8px 12px; border-radius:8px; border:none; cursor:pointer; background: linear-gradient(90deg,#ffd86b,#ff7eb3); color:#222; font-weight:700; }
        .no-result{ color:rgba(255,255,255,0.7); padding:8px 0; }

        .preview-title{ font-size:13px; color:rgba(255,255,255,0.8); margin-bottom:8px; }
        .preview-grid{ display:grid; grid-template-columns: repeat(2, 1fr); gap:8px; }
        .slot.small{ padding:8px; border-radius:8px; color:#111; font-weight:700; display:flex; flex-direction:column; justify-content:center; align-items:flex-start; min-height:56px; }
        .slot.small .label{ font-size:14px; }
        .slot.small .t{ font-size:11px; margin-top:6px; color:rgba(0,0,0,0.6); font-weight:600; }

        /* statuses */
        .slot.empty{ background: linear-gradient(180deg,#e8ffef,#ccffe0); }
        .slot.occupied{ background: linear-gradient(180deg,#ffd6d6,#ffb3b3); }
        .slot.reserved{ background: linear-gradient(180deg,#f0f0f0,#e6e6e6); color:#333; }

        @media (max-width:880px){
          .card{ flex-direction:column; }
          .right{ width:100%; }
        }
      `}&lt;/style&gt;
    &lt;/div&gt;
  );
}
```

**Functionality:**
- Loads and manages parking slot data
- Provides a form for users to specify preferences
- Uses AI logic to suggest the best available slot
- Allows users to reserve suggested slots
- Displays a preview of available slots
- Uses localStorage for data persistence

**Purpose:**
This component provides an AI-powered parking spot suggestion system that helps users find the most suitable parking spots based on their preferences.

### PreferencesForm.jsx

A form component for selecting parking preferences.

```jsx
import React from "react";

export default function PreferencesForm({ prefs, setPrefs, onSuggest }) {
  const toggle = name =&gt; {
    setPrefs(prev =&gt; ({ ...prev, [name]: !prev[name] }));
  };

  return (
    &lt;div className="prefs-card"&gt;
      &lt;h3&gt;Choose preferences&lt;/h3&gt;

      &lt;div className="row"&gt;
        &lt;label className="switch"&gt;
          &lt;input type="checkbox" checked={prefs.ev} onChange={() =&gt; toggle("ev")} /&gt;
          &lt;span /&gt; EV
        &lt;/label&gt;

        &lt;label className="switch"&gt;
          &lt;input type="checkbox" checked={prefs.nearExit} onChange={() =&gt; toggle("nearExit")} /&gt;
          &lt;span /&gt; Near Exit
        &lt;/label&gt;
      &lt;/div&gt;

      &lt;div className="row"&gt;
        &lt;label className="switch"&gt;
          &lt;input type="checkbox" checked={prefs.shade} onChange={() =&gt; toggle("shade")} /&gt;
          &lt;span /&gt; Shade
        &lt;/label&gt;

        &lt;label className="switch"&gt;
          &lt;input type="checkbox" checked={prefs.compact} onChange={() =&gt; toggle("compact")} /&gt;
          &lt;span /&gt; Compact
        &lt;/label&gt;
      &lt;/div&gt;

      &lt;div style={{ marginTop: 12 }}&gt;
        &lt;label style={{ fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}&gt;
          &lt;input type="checkbox" checked={prefs.strongEv} onChange={() =&gt; toggle("strongEv")} /&gt;
          &lt;span&gt;Require EV (strong)&lt;/span&gt;
        &lt;/label&gt;
      &lt;/div&gt;

      &lt;div className="action-row"&gt;
        &lt;button className="suggest-btn" onClick={onSuggest}&gt;Suggest Slot&lt;/button&gt;
      &lt;/div&gt;

      &lt;style&gt;{`
        .prefs-card { background: rgba(255,255,255,0.02); padding: 14px; border-radius: 12px; color: #fff; box-shadow: 0 8px 18px rgba(0,0,0,0.35); }
        .prefs-card h3 { margin: 0 0 10px 0; font-size: 16px; }
        .row { display:flex; gap:12px; margin-bottom:8px; }
        .switch { display:flex; align-items:center; gap:8px; background: rgba(255,255,255,0.03); padding:8px 10px; border-radius:8px; cursor:pointer; }
        .switch input { width: 16px; height:16px; }
        .action-row { display:flex; justify-content:flex-end; margin-top:10px; }
        .suggest-btn { background: linear-gradient(90deg,#6ee7b7,#60a5fa); border: none; padding: 8px 14px; border-radius: 10px; cursor:pointer; font-weight:700; color:#063; }
        @media (max-width:520px){ .row{flex-direction:column;} .action-row{justify-content:center;} }
      `}&lt;/style&gt;
    &lt;/div&gt;
  );
}
```

**Functionality:**
- Provides checkboxes for various parking preferences
- Handles preference toggling through state management
- Includes a button to trigger slot suggestions
- Uses responsive design for different screen sizes
- Implements custom styling through embedded CSS

**Purpose:**
This component allows users to specify their parking preferences which are then used by the suggestion algorithm to find the most suitable parking spot.

### Utils.js

Utility functions for the smart suggestion system.

```jsx
// utils.js
export const LOCAL_KEY = "smart_suggestion_slots_v1";

export function loadSlots(defaultSlots) {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(defaultSlots));
      return defaultSlots;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error("loadSlots error", e);
    return defaultSlots;
  }
}

export function saveSlots(slots) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(slots));
  } catch (e) {
    console.error("saveSlots error", e);
  }
}

/**
 * suggestSlot(slots, strongPrefs, optionalPrefs)
 * - strongPrefs: array of tags that must exist (all)
 * - optionalPrefs: array of tags to prefer (score)
 */
export function suggestSlot(slots, strongPrefs = [], optionalPrefs = []) {
  const empty = slots.filter(s =&gt; s.status === "empty");
  if (!empty.length) return null;

  // 1) match all strongPrefs
  if (strongPrefs.length) {
    const allStrong = empty.filter(s =&gt;
      strongPrefs.every(sp =&gt; s.tags.includes(sp))
    );
    if (allStrong.length) return allStrong[0];
  }

  // 2) match any optionalPrefs (rank by matches count)
  if (optionalPrefs.length) {
    const scored = empty
      .map(s =&gt; {
        const matches = optionalPrefs.reduce((acc, p) =&gt; acc + (s.tags.includes(p) ? 1 : 0), 0);
        return { slot: s, score: matches };
      })
      .sort((a,b) =&gt; b.score - a.score);
    if (scored[0].score &gt; 0) return scored[0].slot;
  }

  // 3) fallback: first empty
  return empty[0];
}
```

**Functionality:**
- Manages localStorage operations for parking slot data
- Implements the core suggestion algorithm
- Filters slots based on strong and optional preferences
- Ranks slots by preference match score

**Purpose:**
This module provides utility functions for managing parking slot data and implementing the AI-powered suggestion logic.

### Slots.json

Sample parking slot data in JSON format.

```json
[
  { "id": 1, "label": "A1", "tags": ["nearExit","compact"], "status": "empty" },
  { "id": 2, "label": "A2", "tags": ["shade","ev"], "status": "empty" },
  { "id": 3, "label": "A3", "tags": ["far","large"], "status": "occupied", "start": 1699990000000 },
  { "id": 4, "label": "B1", "tags": ["nearExit","large"], "status": "empty" },
  { "id": 5, "label": "B2", "tags": ["shade","compact"], "status": "reserved" },
  { "id": 6, "label": "B3", "tags": ["ev","nearExit"], "status": "empty" }
]
```

**Functionality:**
- Provides sample parking slot data with IDs, labels, tags, and status
- Includes various slot characteristics for testing the suggestion system

**Purpose:**
This file contains sample data for the smart suggestion system to demonstrate its functionality.

### Smart Suggestion index.js

Index file for the smart suggestion module.

```jsx
import SuggestionBox from "./SuggestionBox";
export default SuggestionBox;
```

**Functionality:**
- Exports the [SuggestionBox](file:///c:/Park_Zen-main/src/components/SmartSuggestion/SuggestionBox.jsx#L6-L121) component as the default export
- Provides a clean import path for the smart suggestion module

**Purpose:**
This file serves as the entry point for the smart suggestion module, making it easy to import the main component.

## UI Components

### FeedbackCard.jsx

A card component for displaying user feedback and testimonials.

```jsx
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function FeedbackCard({ 
  name,
  role,
  avatar,
  quote,
  rating = 5,
  timeAgo = "2 days ago",
  className = "",
  ...props 
}) {
  return (
    &lt;motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-blue-200 dark:border-blue-500/30",
        className
      )}
      style={{
        backgroundColor: '#ffffff',
        borderColor: '#93c5fd',
        boxShadow: '0 10px 40px rgba(59, 130, 246, 0.2)'
      }}
      {...props}
    &gt;
      {/* Header with Avatar and Name */}
      &lt;div className="flex items-start space-x-4 mb-6"&gt;
        {/* Avatar */}
        &lt;div className="relative flex-shrink-0"&gt;
          {avatar && typeof avatar === 'string' && avatar.startsWith('http') ? (
            &lt;img 
              src={avatar} 
              alt={name}
              className="w-14 h-14 rounded-xl object-cover ring-2 ring-blue-300 dark:ring-blue-500"
              style={{ width: '3.5rem', height: '3.5rem', borderRadius: '0.75rem', objectFit: 'cover', border: '2px solid #93c5fd' }}
            /&gt;
          ) : (
            &lt;div 
              className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg ring-2 ring-blue-300 dark:ring-blue-500"
              style={{
                width: '3.5rem',
                height: '3.5rem',
                borderRadius: '0.75rem',
                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '1.25rem',
                border: '2px solid #93c5fd',
                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
              }}
            &gt;
              {avatar || name?.charAt(0) || 'U'}
            &lt;/div&gt;
          )}
        &lt;/div&gt;

        {/* Name and Role */}
        &lt;div className="flex-1 min-w-0"&gt;
          &lt;h3 className="text-lg font-bold text-gray-900 dark:text-white truncate" style={{ color: '#1e293b', fontWeight: 700 }}&gt;
            {name}
          &lt;/h3&gt;
          &lt;p className="text-sm text-gray-600 dark:text-gray-400 truncate" style={{ color: '#64748b', fontWeight: 500 }}&gt;
            {role}
          &lt;/p&gt;
        &lt;/div&gt;
      &lt;/div&gt;

      {/* Quote */}
      &lt;blockquote className="mb-6"&gt;
        &lt;p className="text-gray-700 dark:text-gray-300 leading-relaxed text-base" style={{ color: '#334155', fontSize: '1rem', lineHeight: '1.75' }}&gt;
          "{quote}"
        &lt;/p&gt;
      &lt;/blockquote&gt;

      {/* Footer with Time and Rating */}
      &lt;div className="flex items-center justify-between pt-4 border-t-2 border-blue-100 dark:border-gray-700" style={{ borderTopColor: '#dbeafe', paddingTop: '1rem' }}&gt;
        {/* Time */}
        &lt;span className="text-sm text-gray-600 dark:text-gray-400" style={{ color: '#64748b', fontWeight: 500 }}&gt;
          {timeAgo}
        &lt;/span&gt;

        {/* Rating */}
        &lt;div className="flex items-center space-x-1"&gt;
          &lt;span className="text-sm font-semibold text-gray-900 dark:text-white mr-1" style={{ color: '#1e293b', fontWeight: 700, fontSize: '0.95rem' }}&gt;
            {rating.toFixed(1)}
          &lt;/span&gt;
          &lt;div className="flex"&gt;
            {[...Array(5)].map((_, index) =&gt; (
              &lt;Star
                key={index}
                className={cn(
                  "w-4 h-4",
                  index &lt; Math.floor(rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-gray-200 text-gray-200 dark:fill-gray-600 dark:text-gray-600"
                )}
                style={{
                  width: '1.1rem',
                  height: '1.1rem',
                  fill: index &lt; Math.floor(rating) ? '#facc15' : '#e5e7eb',
                  color: index &lt; Math.floor(rating) ? '#facc15' : '#e5e7eb'
                }}
              /&gt;
            ))}
          &lt;/div&gt;
        &lt;/div&gt;
      &lt;/div&gt;
    &lt;/motion.div&gt;
  );
}

export default FeedbackCard;
```

**Functionality:**
- Displays user testimonials with avatar, name, role, and quote
- Shows star ratings with visual representation
- Implements hover animations using Framer Motion
- Supports both image avatars and generated letter avatars
- Uses responsive design for different screen sizes

**Purpose:**
This component provides a consistent way to display user feedback and testimonials throughout the application.

### ShinyText.jsx

A text component with a shiny animation effect.

```jsx
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ShinyText({ 
  children, 
  className = "",
  shimmerWidth = 100,
  duration = 3,
  disabled = false,
  ...props 
}) {
  return (
    &lt;motion.span
      className={cn(
        "relative inline-block overflow-hidden",
        disabled && "pointer-events-none",
        className
      )}
      {...props}
    &gt;
      &lt;span className="relative z-10"&gt;{children}&lt;/span&gt;
      {!disabled && (
        &lt;motion.span
          className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/80 to-transparent"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black, transparent)",
          }}
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{
            duration: duration,
            repeat: Infinity,
            ease: "linear",
          }}
        /&gt;
      )}
    &lt;/motion.span&gt;
  );
}

export default ShinyText;
```

**Functionality:**
- Applies a shiny animation effect to text elements
- Uses Framer Motion for smooth animation
- Allows customization of animation duration and shimmer width
- Can be disabled when not needed
- Implements proper z-index layering for visual effects

**Purpose:**
This component adds visual interest to text elements through a shiny animation effect, making them stand out.

### Skeleton.jsx

A skeleton loading component for displaying loading states.

```jsx
import React from 'react';
import { cn } from '@/lib/utils';

const Skeleton = ({ className, ...props }) =&gt; {
  return (
    &lt;div
      className={cn('animate-pulse rounded-md bg-gray-200 dark:bg-gray-700', className)}
      {...props}
    /&gt;
  );
};

export { Skeleton };
```

**Functionality:**
- Provides a simple skeleton loading placeholder
- Uses CSS animation for pulsing effect
- Supports dark mode through Tailwind classes
- Allows customization through className prop

**Purpose:**
This component provides a reusable skeleton loading indicator that can be used to show loading states while content is being fetched.

### SkeletonDemo.jsx

A demo component showcasing the skeleton loading component.

```jsx
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export function SkeletonDemo() {
  return (
    &lt;div className="p-4"&gt;
      &lt;h2 className="text-xl font-bold mb-4"&gt;Skeleton Demo&lt;/h2&gt;
      &lt;div className="space-y-2"&gt;
        &lt;Skeleton className="h-4 w-[250px]" /&gt;
        &lt;Skeleton className="h-4 w-[200px]" /&gt;
        &lt;Skeleton className="h-4 w-[230px]" /&gt;
      &lt;/div&gt;
    &lt;/div&gt;
  );
}
```
graph LR
    A[User Interaction] --> B[Navigation.jsx]
    B --> C[App.jsx State Management]
    C --> D[Page Routing]
    D --> E[Component Rendering]
    
    E --> F[UI Components]
    F --> G[User Input/Data Entry]
    G --> H[Form Validation]
    H --> I[Data Processing]
    
    I --> J[Smart Suggestion Engine]
    J --> K[Parking Slot Recommendations]
    K --> L[UI Display]
    
    I --> M[Booking System]
    M --> N[Reservation Processing]
    N --> O[Confirmation]
    
    I --> P[User Profile Management]
    P --> Q[LocalStorage Operations]
    Q --> R[Persistent Data]
    
    J --> S[Slots.json Data]
    M --> T[Booking Data]
    P --> U[User Preferences]
    
    O --> V[QR Code Generation]
    V --> W[User Notification]
    
    style A fill:#4f8bff
    style B fill:#4f8bff
    style C fill:#4f8bff
    style D fill:#4f8bff
    
    style E fill:#6ec9c0
    style F fill:#6ec9c0
    style L fill:#6ec9c0
    
    style I fill:#ff9e6d
    style J fill:#ff9e6d
    style M fill:#ff9e6d
    style P fill:#ff9e6d
    
    style Q fill:#c29cff
    style R fill:#c29cffgraph LR
    A[User Interaction] --> B[Navigation.jsx]
    B --> C[App.jsx State Management]
    C --> D[Page Routing]
    D --> E[Component Rendering]
    
    E --> F[UI Components]
    F --> G[User Input/Data Entry]
    G --> H[Form Validation]
    H --> I[Data Processing]
    
    I --> J[Smart Suggestion Engine]
    J --> K[Parking Slot Recommendations]
    K --> L[UI Display]
    
    I --> M[Booking System]
    M --> N[Reservation Processing]
    N --> O[Confirmation]
    
    I --> P[User Profile Management]
    P --> Q[LocalStorage Operations]
    Q --> R[Persistent Data]
    
    J --> S[Slots.json Data]
    M --> T[Booking Data]
    P --> U[User Preferences]
    
    O --> V[QR Code Generation]
    V --> W[User Notification]
    
    style A fill:#4f8bff
    style B fill:#4f8bff
    style C fill:#4f8bff
    style D fill:#4f8bff
    
    style E fill:#6ec9c0
    style F fill:#6ec9c0
    style L fill:#6ec9c0
    
    style I fill:#ff9e6d
    style J fill:#ff9e6d
    style M fill:#ff9e6d
    style P fill:#ff9e6d
    
    style Q fill:#c29cff
    style R fill:#c29cff
**Functionality:**
- Demonstrates the usage of the [Skeleton](file:///c:/Park_Zen-main/src/components/ui/skeleton.jsx#L4-L10) component
- Shows multiple skeleton elements with different widths
- Provides a clear example of how to use the component

**Purpose:**
This component serves as a demonstration of the skeleton loading component for developers to reference.

## Utility Functions

### lib/utils.js

Utility functions for class name management.

```jsx
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
```

**Functionality:**
- Combines multiple class name utilities
- Uses clsx for conditional class names
- Uses tailwind-merge to resolve conflicts in Tailwind classes

**Purpose:**
This utility function provides a convenient way to combine and manage CSS class names in React components.

## Styling Files

### index.css

Global CSS styles for the application.

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Glassmorphism effect */
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.dark .glass {
  background: rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
}

::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.5);
}

.dark ::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
}

.dark ::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
}

.dark ::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}
```

**Functionality:**
- Imports Tailwind CSS base, components, and utilities
- Defines glassmorphism effect classes
- Customizes scrollbar appearance for better UX

**Purpose:**
This file provides global styles and utility classes for the entire application.

### Booking.css

Styles specific to the booking page.

```css
/* Full Page Reset */
body, html {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  font-family: "Poppins", sans-serif;
}

/* FULL SCREEN BACKGROUND OUTSIDE */
.booking-bg-full {
  background-image: url("booking.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
  width: 100%;
  min-height: 100vh;
  padding: 40px 0;
}

/* MAIN PAGE WRAPPER (no background here) */
.booking-page {
  max-width: 1300px;
  margin: auto;
  padding: 20px;
}

/* Titles */
.main-title {
  text-align: center;
  font-size: 34px;
  font-weight: 700;
  margin-bottom: 5px;
  color: #ffffff; /* White */
}

.sub-title {
  text-align: center;
  font-size: 17px;
  color: #f1f1f1;  /* Light for dark backgrounds */
  margin-bottom: 30px;
}

/* Grid Layout */
.booking-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
}

/* Card Design */
.card {
  background: rgba(0, 0, 0, 0.885); /* dark glass card */
  padding: 40px;
  border-radius: 18px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.815);
  backdrop-filter: blur(10px); /* keeps glass effect */
  color: #fff; /* make text readable */
}

.card h2,
.card label,
.card p,
.card .address,
.card input,
.card select {
  color: #fff !important;
}

input, select {
  background: rgba(255,255,255,0.15);
  color: #fff;
  border: 1px solid rgba(255,255,255,0.4);
}

input::placeholder {
  color: #e5e5e5;
}

.card h2 {
  margin: 0 0 15px;
}

/* Parking Info */
.address {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
  color: #444;
  font-size: 16px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 15px;
}

.info-grid label {
  font-size: 13px;
  color: #666;
}

.info-grid p {
  font-size: 17px;
  font-weight: 600;
}

/* Form */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

.full-row {
  grid-column: span 2;
}

label {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
  display: block;
}

input, select {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 15px;
  outline: none;
  transition: 0.2s;
}

input:focus, select:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.25);
}

/* Button */
.button-primary {
  grid-column: span 2;
  padding: 14px;
  background: #6a0dad; /* Purple base */
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 17px;
  font-weight: 600;
  transition: 0.25s;

  /* Neon Glow */
  box-shadow: 
    0 0 8px #b32aff,
    0 0 16px #b32aff,
    0 0 24px #b32aff;
}

.button-primary:hover {
  background: #7d12ff;
  box-shadow: 
    0 0 12px #c14bff,
    0 0 22px #c14bff,
    0 0 32px #c14bff;
}

.button-primary:hover {
  text-shadow: 0 0 8px #e29cff;
}

/* Price Summary */
.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  font-size: 16px;
  border-bottom: 1px solid #eee;
}

.summary-row:last-child {
  border-bottom: none;
}

.summary-total {
  font-size: 20px;
  font-weight: 700;
  margin-top: 12px;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-box {
  background: white;
  width: 90%;
  max-width: 420px;
  padding: 30px;
  border-radius: 16px;
  text-align: center;
  animation: pop 0.3s ease;
}

.success-checkmark {
  font-size: 60px;
  color: #22c55e;
  margin-bottom: 10px;
}

.close-btn {
  width: 100%;
  padding: 14px;
  border: none;
  background: #2563eb;
  color: white;
  border-radius: 10px;
  font-size: 16px;
  margin-top: 20px;
  cursor: pointer;
  transition: 0.25s;
}

.close-btn:hover {
  background: #1d4ed8;
}

/* Animation */
@keyframes pop {
  from { transform: scale(0.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

/* Responsive */
@media (max-width: 900px) {
  .booking-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .button-primary {
    grid-column: span 1;
  }
}
```

**Functionality:**
- Provides styles specific to the booking page
- Implements a dark theme with glassmorphism effects
- Defines responsive grid layouts
- Styles form elements and buttons
- Creates modal and animation effects

**Purpose:**
This file contains all the CSS styles specific to the booking page, providing a consistent look and feel.

### PeakHours.css

Styles specific to the peak hours prediction page.

```css
/* Background image wrapper */
.parking-bg {
  background-image: url("/Peak.jpg");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  background-color: #0a0f1f;
  padding: 40px 0;
  min-height: 100vh;
  width: 100%;
}

/* ===========================
   DARK MODE CARD
=========================== */
.peak-container {
  background: #0d0f17; /* matte dark */
  padding: 40px;
  border-radius: 18px;
  max-width: 1150px;
  margin: 20px auto;

  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow:
    0 12px 40px rgba(0, 0, 0, 0.75),
    0 0 20px rgba(93, 135, 255, 0.18); /* soft neon glow */

  color: #e5e7eb;
}

.peak-container h2 {
  margin-bottom: 20px;
  font-weight: 600;
  color: #ffffff;
  letter-spacing: 0.5px;
}

/* ===========================
   SELECT DROPDOWN
=========================== */
.day-selector {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.day-selector select {
  padding: 10px 12px;
  border-radius: 8px;
  background: #1a1d29;
  border: 1px solid #3a3f51;
  color: #e5e7eb;
}

.day-selector select:focus {
  outline: none;
  border-color: #6a8bff;
  box-shadow: 0 0 8px rgba(106, 139, 255, 0.4);
}

/* ===========================
   CHART GRID - DARK THEME
=========================== */
.chart-container {
  width: 100%;
  height: 320px !important;
  display: flex !important;
  align-items: flex-end !important;
  justify-content: space-between;

  padding: 12px 6px;
  border-radius: 10px;

  background: #131622;
  border: 1px solid rgba(255, 255, 255, 0.12);

  box-sizing: border-box;
}

/* Each bar slot */
.bar-wrapper {
  width: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: scaleY(2.4);
  transform-origin: bottom;
}

/* Actual bar */
.bar {
  width: 100%;
  background: #4f7aff;
  border-radius: 4px 4px 0 0;
  transition: height 0.5s ease;
  min-height: 3px;
}

/* Max hour — bright neon green */
.bar-max {
  background: #00e676 !important;
}

/* Min hour — neon blue */
.bar-min {
  background: #448aff !important;
}

/* Hour numbers */
.bar-label {
  font-size: 10px;
  margin-top: 4px;
  color: #c5c7d3;
}

/* ===========================
   PREDICTION BOX - DARK
=========================== */
.prediction-box {
  background: rgba(59, 130, 246, 0.12);
  padding: 15px;
  border-radius: 10px;
  border-left: 5px solid #3b82f6;
  margin-bottom: 15px;
}

.prediction-box h3 {
  margin: 0 0 10px;
  color: #e5e7eb;
}

.prediction-text {
  margin-top: 10px;
  font-weight: 500;
  color: #d3d7e2;
}

/* ===========================
   WARNING BOXES
=========================== */
.warning-box .warning {
  background: rgba(255, 180, 70, 0.14);
  border-left: 4px solid #fbbf24;
  padding: 10px;
  border-radius: 8px;
  margin-top: 10px;
  color: #f7d6a8;
}
```

**Functionality:**
- Provides styles specific to the peak hours prediction page
- Implements a dark theme with neon accents
- Styles the custom bar chart visualization
- Defines responsive layouts for different screen sizes

**Purpose:**
This file contains all the CSS styles specific to the peak hours prediction page, providing a consistent dark-themed interface.

### Auth.css

Styles for authentication pages (login and signup).

```css
/* Full background */
.auth-bg {
  height: 100vh;
  width: 100%;
  background-image: url("/Login.jpg"); 
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

body {
  margin: 0;
  padding: 0;
}

/* Glassmorphism Card – Bigger Version */
.auth-card {
  width: 420px;               /* bigger width */
  padding: 60px;              /* taller inside */
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(12px);
  border-radius: 18px;
  box-shadow: 0 0 30px rgba(0,0,0,0.55);

  transform: perspective(800px) rotateY(-5deg);
  transition: 0.3s ease-in-out;
}

.auth-card:hover {
  transform: perspective(800px) rotateY(0deg);
}

/* Heading */
.auth-card h2 {
  color: #ffffff;
  margin-bottom: 30px;
  text-align: center;
  font-size: 30px;            /* bigger title */
  letter-spacing: 0.5px;
}

/* Inputs – Bigger */
.auth-card input {
  width: 100%;
  margin: 12px 0;
  padding: 18px;              /* larger input height */
  border: none;
  border-radius: 10px;
  outline: none;
  font-size: 16px;            /* slightly bigger text */
  background: rgba(255,255,255,0.95);
}

/* Button – Bigger */
.auth-card button {
  width: 110%;
  padding: 14px;               /* taller button */
  margin-top: 18px;
  background: #00b7ff;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 17px;             /* bigger text */
  font-weight: 600;
  transition: 0.2s ease;
}

.auth-card button:hover {
  background: #009ad6;
  transform: scale(1.03);
}

/* Footer Text */
.auth-card p {
  margin-top: 20px;
  color: #e3e3e3;
  text-align: center;
  font-size: 15px;
}

.auth-card span {
  color: #00d9ff;
  cursor: pointer;
  font-weight: bold;
}
```

**Functionality:**
- Provides styles for authentication pages
- Implements glassmorphism effect for the auth card
- Styles form inputs and buttons
- Adds hover effects and transitions
- Uses a full-screen background image

**Purpose:**
This file contains all the CSS styles for authentication pages, providing a consistent and visually appealing login/signup experience.

---

This documentation provides a comprehensive overview of all components and files in the Smart Parking Spot Finder & Booking System. Each component is documented with its complete code snippet, detailed explanation of functionality, and purpose within the application.