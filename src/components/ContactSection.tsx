import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Instagram, Linkedin } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          name: formData.name,
          email: formData.email,
          message: formData.message
        }
      });

      if (error) {
        throw error;
      }

      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });
      
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or contact me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/shashank-kambam',
      icon: <Linkedin className="w-6 h-6" />
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/shashankkambam/',
      icon: <Instagram className="w-6 h-6" />
    }
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-jet-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-space-grotesk font-bold text-gradient mb-4">
            Let's Work Together
          </h2>
          <p className="text-xl text-text-light/80 max-w-3xl mx-auto">
            Have a project in mind? I'd love to hear about it and discuss how we can bring your ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="animate-slide-in-left">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-light mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-midnight-indigo/50 border border-electric-purple/20 
                           rounded-lg text-white placeholder-text-light/50 focus:outline-none 
                           focus:border-electric-purple focus:ring-2 focus:ring-electric-purple/20 
                           transition-all duration-300"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-light mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-midnight-indigo/50 border border-electric-purple/20 
                           rounded-lg text-white placeholder-text-light/50 focus:outline-none 
                           focus:border-electric-purple focus:ring-2 focus:ring-electric-purple/20 
                           transition-all duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-light mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-midnight-indigo/50 border border-electric-purple/20 
                           rounded-lg text-white placeholder-text-light/50 focus:outline-none 
                           focus:border-electric-purple focus:ring-2 focus:ring-electric-purple/20 
                           transition-all duration-300 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-gradient-blue text-white font-semibold rounded-lg 
                         transition-all duration-300 hover:scale-105 hover:shadow-lg 
                         hover:shadow-blue-500/25 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          {/* Contact Info & Social Links */}
          <div className="animate-slide-in-right">
            <div className="bg-midnight-indigo/30 backdrop-blur-sm border border-electric-purple/20 
                          rounded-2xl p-8">
              <h3 className="text-2xl font-space-grotesk font-semibold text-white mb-6">
                Get In Touch
              </h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-electric-purple/20 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-electric-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 012.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-text-light/60 text-sm">Email</p>
                    <p className="text-white">kambam.shashank06@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-neon-pink/20 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-neon-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-text-light/60 text-sm">Phone</p>
                    <p className="text-white">+91 9390610327</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-cyan-400/20 rounded-lg flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-text-light/60 text-sm">Location</p>
                    <p className="text-white">Hyderabad, Telangana</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Follow Me</h4>
                <div className="flex gap-4">
                  <a
                    href={socialLinks[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-midnight-indigo/50 border border-electric-purple/20 
                             rounded-lg flex items-center justify-center text-text-light 
                             transition-all duration-300 hover:bg-gray-800 hover:border-gray-600
                             hover:text-white hover:scale-110"
                  >
                    {socialLinks[0].icon}
                  </a>
                  <a
                    href={socialLinks[1].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-midnight-indigo/50 border border-electric-purple/20 
                             rounded-lg flex items-center justify-center text-text-light 
                             transition-all duration-300 hover:bg-blue-600 hover:border-blue-500
                             hover:text-white hover:scale-110"
                  >
                    {socialLinks[1].icon}
                  </a>
                  <a
                    href={socialLinks[2].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-midnight-indigo/50 border border-electric-purple/20 
                             rounded-lg flex items-center justify-center text-text-light 
                             transition-all duration-300 hover:bg-gradient-to-br hover:from-purple-600 
                             hover:to-pink-500 hover:border-pink-400 hover:text-white hover:scale-110"
                  >
                    {socialLinks[2].icon}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
