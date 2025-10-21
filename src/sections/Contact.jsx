import { useState, useEffect } from "react";
import { copyrightSign } from "../assets/icons";
import { footerLogo } from "../assets/images";
import { footerLinks, socialMedia } from "../constants";

const Footer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    subject: "general"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  useEffect(() => {
    // Initialize ScrollReveal animations
    const initScrollReveal = () => {
      if (typeof window !== 'undefined' && window.ScrollReveal) {
        const sr = ScrollReveal();
        
        // Contact form animation
        sr.reveal('.contact-form', {
          origin: 'bottom',
          distance: '50px',
          duration: 1000,
          delay: 200,
          easing: 'ease-in-out',
          reset: false
        });

        // Contact info animation
        sr.reveal('.contact-info', {
          origin: 'left',
          distance: '50px',
          duration: 1000,
          delay: 300,
          easing: 'ease-in-out',
          reset: false
        });

        // Map animation
        sr.reveal('.map-container', {
          origin: 'right',
          distance: '50px',
          duration: 1000,
          delay: 400,
          easing: 'ease-in-out',
          reset: false
        });

        // Social media animation
        sr.reveal('.social-media', {
          origin: 'bottom',
          distance: '30px',
          duration: 800,
          delay: 500,
          easing: 'ease-out',
          reset: false
        });

        // Footer bottom animation
        sr.reveal('.footer-bottom', {
          origin: 'bottom',
          distance: '20px',
          duration: 600,
          delay: 200,
          easing: 'ease-out',
          reset: false
        });
      }
    };

    // Load ScrollReveal if not already loaded
    if (typeof window !== 'undefined') {
      if (window.ScrollReveal) {
        initScrollReveal();
      } else {
        // Dynamically load ScrollReveal
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/scrollreveal';
        script.onload = initScrollReveal;
        document.head.appendChild(script);
      }
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("");

    try {
      // Gamitin ang FormSubmit para direktang mag-email
      const response = await fetch('https://formsubmit.co/ajax/joshumbay5@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Message from ${formData.name}`,
          _replyto: formData.email,
          _captcha: "false", // Optional: disable captcha
          _template: "table" // Optional: email template
        })
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "", subject: "general" });
      } else {
        setSubmitStatus("error");
      }
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(""), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Capstone Project Contact Information (Joshua Meredores/Team Contact)
  const contactInfo = [
    { 
      icon: "phone", 
      label: "Phone", 
      value: "+639504057000" 
    },
    { 
      icon: "email", 
      label: "Email", 
      value: "joshumbay5@gmail.com" // Updated to match FormSubmit email
    },
    { 
      icon: "location", 
      label: "Office Location", 
      value: "Upper Molave St., Group 1 Area B, Payatas, Quezon City" 
    }
  ];

  // Updated social media links with Facebook group link
  const updatedSocialMedia = socialMedia.map(link => {
    if (link.alt === "facebook logo") {
      return {
        ...link,
        href: "https://www.facebook.com/share/g/1EyDoxKJ5q/"
      };
    }
    return link;
  });

  const MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3858.9192534575975!2d121.09677327599723!3d14.717469773229868!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x339794025d5d862f%3A0xb35a9689f81d5828!2sPayatas%2C%20Quezon%20City%2C%20Metro%20Manila!5e0!3m2!1sen!2sph!4v1700201234567!5m2!1sen!2sph";

  return (
    <main id="home" className="bg-gray-50">
      <footer id="contact-us" className="w-full py-8 md:py-16 px-4 sm:px-6 lg:px-10 bg-white text-gray-900 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          {/* Main Content Container */}
          <div className="flex flex-col lg:flex-row justify-center items-start gap-6 md:gap-8 lg:gap-12 xl:gap-16">
            
            {/* === Left Side - GET IN TOUCH Box === */}
            <div className="w-full lg:flex-1 lg:min-w-[300px] lg:max-w-[400px] contact-info">
              <div className="bg-gray-100 p-6 md:p-8 h-full border border-gray-300 rounded-lg slide-down">
                <h4 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-gray-900">
                  GET IN TOUCH
                </h4>
                
                <p className="text-sm md:text-base leading-5 md:leading-6 text-gray-600 mb-6 md:mb-8">
                  We are committed to delivering user-friendly platforms that foster better communication and efficient community operations.
                </p>
                
                {/* Contact Details List */}
                <div className="space-y-4 md:space-y-6">
                  {contactInfo.map((item, index) => (
                    <div key={index} className="flex items-start gap-3 md:gap-4 interval">
                      <div className="flex-shrink-0 p-2 rounded-full bg-white shadow-md">
                        <svg className="w-4 h-4 md:w-5 md:h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d={
                              item.icon === 'phone' ? "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-4.01C7.82 21 4 17.18 4 12.01V8a2 2 0 012-2z" :
                              item.icon === 'email' ? "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M3 17V7a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z" :
                              "M15 10.5a3 3 0 11-6 0 3 3 0 016 0zM19.5 10.5a7.5 7.5 0 10-15 0 7.5 7.5 0 0015 0z"
                            }
                          />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-500 text-xs md:text-sm">{item.label}</p>
                        <p className="text-gray-900 font-semibold text-sm md:text-base break-words">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* === Center - Contact Form === */}
            <div className="w-full lg:flex-1 lg:max-w-[600px] lg:pl-0 xl:pl-12 contact-form">
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
                  <div className="flex-1 min-w-0 slide-right">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-b border-gray-400 bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-500 transition-all duration-300 text-base md:text-xs"
                      placeholder="Ex. John Doe"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0 slide-left">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-b border-gray-400 bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-500 transition-all duration-300 text-base md:text-xs"
                      placeholder="Ex. johndoe@gmail.com"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="relative slide-up">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full p-4 border border-gray-400 rounded-lg bg-transparent text-gray-900 placeholder-gray-500 focus:outline-none focus:border-green-500 transition-all duration-300 resize-none h-32 md:h-40 text-base md:text-md"
                    placeholder="Your Message"
                    required
                    disabled={isSubmitting}
                  ></textarea>
                </div>

                {/* Submit Status Messages */}
                {submitStatus === "success" && (
                  <div className="p-3 bg-green-100 border border-green-500 rounded-lg text-green-700 text-sm fade-in">
                    ✅ Thank you! Your message has been sent successfully to Joshua.
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="p-3 bg-red-100 border border-red-500 rounded-lg text-red-700 text-sm fade-in">
                    ❌ Sorry, there was an error sending your message. Please try again.
                  </div>
                )}

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-6 bg-green-500 text-white rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-white transition-all duration-300 font-semibold shadow-lg shadow-green-500/30 disabled:opacity-50 disabled:cursor-not-allowed text-base md:text-lg slide-up"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>

              {/* Social Media Icons - Using updatedSocialMedia with Facebook group link */}
              <div className="flex justify-center lg:justify-start gap-4 mt-6 md:mt-8 social-media">
                {updatedSocialMedia.map((link, index) => (
                  <a 
                    key={index} 
                    href={link.href}
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="transform hover:scale-110 transition-transform duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-10 h-10 flex justify-center items-center bg-gray-200 rounded-full cursor-pointer hover:bg-green-500 transition-colors duration-300">
                      <img 
                        src={link.src} 
                        alt={link.alt} 
                        width={20} 
                        height={20} 
                        className='object-contain'
                      />
                    </div>
                  </a>
                ))}
              </div>
            </div>
            
            {/* === Right Side - Location Map === */}
            <div className="w-full lg:flex-1 lg:max-w-md map-container">
              <h4 className="text-xl md:text-2xl font-bold mb-4 text-gray-700 text-left slide-down">
                Location Map
              </h4>

              <div className="w-full h-48 sm:h-56 md:h-64 lg:h-48 xl:h-56 bg-gray-200 border border-gray-300 rounded-lg overflow-hidden shadow-lg fade-in">
                <iframe 
                  src={MAPS_EMBED_URL}
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Capstone Project Location Map"
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>

          {/* --- Footer Bottom Section --- */}
          <hr className="mt-12 md:mt-24 border-gray-300" />
          
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-600 mt-6 md:mt-8 footer-bottom">
            <div className="flex items-center gap-2 font-montserrat cursor-pointer order-2 sm:order-1 fade-in">
              <img
                src={copyrightSign}
                alt='copyright sign'
                width={16}
                height={16}
                className='rounded-full'
              />
              <p className="text-xs md:text-sm text-center sm:text-left">
                Copyright © 2025 Capstone Project Team. All Rights Reserved.
              </p>
            </div>
            
            <p className="font-montserrat cursor-pointer text-xs md:text-sm order-1 sm:order-2 text-center sm:text-right fade-in">
              Privacy Policy & Terms of Service
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Footer;