import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Globe } from 'lucide-react';
import { Github, Linkedin, Instagram } from './Icons';
import { NodeIllustration } from './NodeIllustration';

export const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validateForm = () => {
    const tempErrors = {};
    if (!formState.name.trim()) tempErrors.name = 'Name is required';
    if (!formState.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      tempErrors.email = 'Invalid email address';
    }
    if (!formState.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API delivery delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const contactInfo = [
    { icon: <Mail size={16} />, label: 'Email Address', value: 'fardeenkhann2003@gmail.com', href: 'mailto:fardeenkhann2003@gmail.com' },
    { icon: <Phone size={16} />, label: 'Phone Contact', value: '+91 6366625607', href: 'tel:+916366625607' },
    { icon: <MapPin size={16} />, label: 'Studio Location', value: 'Mysore, Karnataka, India', href: 'https://maps.google.com' }
  ];

  const socialLinks = [
    { icon: <Github size={18} />, href: 'https://github.com/Fardeenkhan17', label: 'GitHub' },
    { icon: <Linkedin size={18} />, href: 'https://linkedin.com/in/md-fardeen-khan-5aa21b363', label: 'LinkedIn' },
    { icon: <Instagram size={18} />, href: 'https://instagram.com/fardeenkhann2003', label: 'Instagram' },
    { icon: <Globe size={18} />, href: 'https://github.com/Fardeenkhan17', label: 'Website' }
  ];

  return (
    <section 
      id="contact" 
      className="py-24 max-w-[1200px] mx-auto px-6 border-t border-ash-gray/25"
    >
      {/* Section Header */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00827c]" />
          <span className="text-eyebrow text-fog-veil uppercase tracking-[2.4px]">
            Inquiries
          </span>
        </div>
        
        <h2 className="text-heading-lg text-snow-sheet font-matter max-w-2xl leading-tight">
          Connect With Fardeen
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-6 flex flex-col h-full">
          
          <div className="p-10 bg-midnight-current rounded-cards border border-ash-gray/20 h-full flex flex-col justify-center">
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="text-caption text-fog-veil uppercase tracking-[1px] mb-2 block font-medium">Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    className="w-full bg-abyssal-teal border border-ash-gray/70 dark:border-ash-gray/30 rounded-inputs px-4 py-3 text-body text-snow-sheet placeholder-fog-veil/60 dark:placeholder-fog-veil/30 focus:outline-none focus:border-ice-mist transition-colors duration-200" 
                    placeholder="Enter name"
                  />
                  {errors.name && <span className="text-[11px] text-red-400 mt-1 block">{errors.name}</span>}
                </div>

                {/* Email */}
                <div>
                  <label className="text-caption text-fog-veil uppercase tracking-[1px] mb-2 block font-medium">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formState.email}
                    onChange={handleInputChange}
                    className="w-full bg-abyssal-teal border border-ash-gray/70 dark:border-ash-gray/30 rounded-inputs px-4 py-3 text-body text-snow-sheet placeholder-fog-veil/60 dark:placeholder-fog-veil/30 focus:outline-none focus:border-ice-mist transition-colors duration-200" 
                    placeholder="Enter email"
                  />
                  {errors.email && <span className="text-[11px] text-red-400 mt-1 block">{errors.email}</span>}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="text-caption text-fog-veil uppercase tracking-[1px] mb-2 block font-medium">Message</label>
                <textarea 
                  name="message"
                  rows="4"
                  value={formState.message}
                  onChange={handleInputChange}
                  className="w-full bg-abyssal-teal border border-ash-gray/70 dark:border-ash-gray/30 rounded-inputs px-4 py-3 text-body text-snow-sheet placeholder-fog-veil/60 dark:placeholder-fog-veil/30 focus:outline-none focus:border-ice-mist transition-colors duration-200 resize-none" 
                  placeholder="Details of inquiry..."
                />
                {errors.message && <span className="text-[11px] text-red-400 mt-1 block">{errors.message}</span>}
              </div>

              {/* Submit triggers */}
              <div className="flex items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-6 py-3.5 bg-[#00827c] hover:bg-[#00605b] text-white font-matter text-[12px] font-medium tracking-[1.44px] uppercase rounded-buttons hover:scale-[1.01] active:scale-95 transition-all duration-200 disabled:opacity-50 shadow-md shadow-[#00827c]/10"
                >
                  {isSubmitting ? 'Transmitting...' : 'Send Message'}
                  <Send size={12} className="stroke-[2.5]" />
                </button>

                <AnimatePresence>
                  {submitted && (
                    <motion.div 
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-emerald-400 text-body"
                    >
                      <CheckCircle2 size={16} />
                      <span>Transmission Received.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>

        </div>

        {/* Right Column: Address details */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6 h-full">
          {/* Contact coordinates list */}
          <div className="p-8 bg-midnight-current rounded-cards border border-ash-gray/10 space-y-6 flex-grow flex flex-col justify-center">
            {contactInfo.map((info, idx) => (
              <a 
                key={idx}
                href={info.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 group"
              >
                <div className="p-3 bg-tide-pool-teal/20 rounded-md text-[#003734] dark:text-[#cbfffc] group-hover:bg-tide-pool-teal/40 group-hover:text-snow-sheet transition-colors duration-200">
                  {info.icon}
                </div>
                <div>
                  <span className="text-eyebrow text-fog-veil/50 block">{info.label}</span>
                  <span className="text-body text-snow-sheet font-medium mt-1 block group-hover:text-gradient-current transition-colors duration-200">
                    {info.value}
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Social Row icons */}
          <div className="flex justify-between items-center bg-midnight-current p-6 rounded-cards border border-ash-gray/10">
            <span className="text-eyebrow text-fog-veil uppercase tracking-[1px]">
              Networks
            </span>
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-buttons border border-ash-gray/30 text-fog-veil hover:text-snow-sheet hover:border-[#cbfffc]/50 hover:bg-[#cbfffc]/5 transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
