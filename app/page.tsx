"use client";

import { useState } from "react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement;
    setFormData({
      ...formData,
      [target.name]: target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Modern Shopify-style Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Luxury Brand */}
            <div className="flex items-center">
              <div className="text-2xl font-serif font-light tracking-wide text-gray-900">MLR Mainline Randy</div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Home</a>
              <button 
                onClick={() => scrollToSection('services')}
                className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
              >
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              <div className="flex flex-col space-y-3">
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors font-medium py-2">Home</a>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-gray-600 hover:text-gray-900 transition-colors font-medium py-2 text-left"
                >
                  Services
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-600 hover:text-gray-900 transition-colors font-medium py-2 text-left"
                >
                  About
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-600 hover:text-gray-900 transition-colors font-medium py-2 text-left"
                >
                  Contact
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Luxury Hero Section with Video Background */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2d4a2b] via-[#1f3320] to-[#4a3c6d] opacity-90"></div>
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
          </video>
        </div>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        
        {/* Hero Content */}
        <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-white mb-8 leading-tight animate-fade-in-up">
            Your website may look impressive but performance is what drives results.
            <br />
            <span className="block text-[#b8860b] font-light">Engineered for Presence. Designed for Growth.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up-delayed">
            We improve speed, responsiveness, UX, and data systems for a seamless high-performance experience - while preserving your original design and brand identity.
          </p>
          
          <button 
            onClick={() => scrollToSection('services')}
            className="btn-primary animate-fade-in-up-delayed-2 bg-[#2d4a2b] hover:bg-[#1f3320] text-white px-8 py-4 text-lg"
          >
            Explore Services
          </button>
        </div>
        
        {/* Luxury Animations */}
        <style jsx>{`
          @keyframes fade-in-up {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .animate-fade-in-up {
            animation: fade-in-up 1.2s ease-out forwards;
          }
          
          .animate-fade-in-up-delayed {
            animation: fade-in-up 1.2s ease-out 0.3s forwards;
            opacity: 0;
          }
          
          .animate-fade-in-up-delayed-2 {
            animation: fade-in-up 1.2s ease-out 0.6s forwards;
            opacity: 0;
          }
        `}</style>
      </section>

      {/* Luxury Service Grid Section */}
      <section id="services" className="py-24 bg-[#fafaf9]">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-[#2d4a2b] mb-6">
              Our Services
            </h2>
            <p className="text-xl text-[#6b7280] max-w-3xl mx-auto leading-relaxed">
              Curated digital experiences crafted with precision and elegance for discerning brands
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {/* Service Card 1 */}
            <div className="service-card">
              <h3 className="service-title">Web Development</h3>
              <p className="service-description">Custom websites and web applications built with architectural precision and aesthetic excellence</p>
              <a href="/services/web-development" className="service-link">
                View Service
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            
            {/* Service Card 2 */}
            <div className="service-card">
              <h3 className="service-title">Performance Optimization</h3>
              <p className="service-description">Engineered solutions that elevate speed, enhance user experience, and drive measurable results</p>
              <a href="/services/performance-optimization" className="service-link">
                View Service
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            
            {/* Service Card 3 */}
            <div className="service-card">
              <h3 className="service-title">Automation Systems</h3>
              <p className="service-description">Intelligent workflows that streamline operations and unlock your business's full potential</p>
              <a href="/services/automation-systems" className="service-link">
                View Service
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            
            {/* Service Card 4 */}
            <div className="service-card">
              <h3 className="service-title">E-commerce Solutions</h3>
              <p className="service-description">Sophisticated online retail experiences that blend functionality with exceptional design</p>
              <a href="/services/ecommerce-solutions" className="service-link">
                View Service
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            
            {/* Service Card 5 */}
            <div className="service-card">
              <h3 className="service-title">Digital Strategy</h3>
              <p className="service-description">Strategic vision and tactical execution that transforms digital presence into competitive advantage</p>
              <a href="/services/digital-strategy" className="service-link">
                View Service
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
            
            {/* Service Card 6 */}
            <div className="service-card">
              <h3 className="service-title">Maintenance & Support</h3>
              <p className="service-description">Comprehensive care and continuous optimization to ensure peak performance and longevity</p>
              <a href="/services/maintenance-support" className="service-link">
                View Service
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* High-End Google Reviews Section */}
      <section className="py-24 bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d]">
        <div className="container">
          <div className="text-center mb-16 opacity-0 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-white mb-6">
              Client Reviews
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Real experiences from clients who have worked with MLR Mainline Randy
            </p>
          </div>
          
          {/* Horizontal Scroll Carousel */}
          <div className="overflow-x-auto pb-6">
            <div className="flex space-x-6 min-w-max px-4">
              {/* Review Card 1 */}
              <div className="bg-white rounded-xl shadow-lg p-6 w-80 flex-shrink-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in-up animate-delay-100">
                <div className="flex items-start space-x-4">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face&auto=format" 
                    alt="James Robertson" 
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <div className="flex text-[#b8860b]">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                      </div>
                      <span className="ml-2 text-xs text-gray-500">Verified Google Review</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1">James Robertson</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      The website they built for my business completely changed how we attract clients. Clean design and fast performance.
                    </p>
                  </div>
                </div>
              </div>

              {/* Review Card 2 */}
              <div className="bg-white rounded-xl shadow-lg p-6 w-80 flex-shrink-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in-up animate-delay-200">
                <div className="flex items-start space-x-4">
                  <img 
                    src="https://images.unsplash.com/photo-1494790108755-2616b332c1cf?w=80&h=80&fit=crop&crop=face&auto=format" 
                    alt="Emily Carter" 
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <div className="flex text-[#b8860b]">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                      </div>
                      <span className="ml-2 text-xs text-gray-500">Verified Google Review</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1">Emily Carter</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Professional from start to finish. Everything was delivered exactly as expected and on time.
                    </p>
                  </div>
                </div>
              </div>

              {/* Review Card 3 */}
              <div className="bg-white rounded-xl shadow-lg p-6 w-80 flex-shrink-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in-up animate-delay-300">
                <div className="flex items-start space-x-4">
                  <img 
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face&auto=format" 
                    alt="Michael Chen" 
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <div className="flex text-[#b8860b]">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                      </div>
                      <span className="ml-2 text-xs text-gray-500">Verified Google Review</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1">Michael Chen</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      The automation systems saved us hours every week. Best investment we've made for our business.
                    </p>
                  </div>
                </div>
              </div>

              {/* Review Card 4 */}
              <div className="bg-white rounded-xl shadow-lg p-6 w-80 flex-shrink-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in-up animate-delay-400">
                <div className="flex items-start space-x-4">
                  <img 
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face&auto=format" 
                    alt="Sarah Williams" 
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <div className="flex text-[#b8860b]">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                      </div>
                      <span className="ml-2 text-xs text-gray-500">Verified Google Review</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1">Sarah Williams</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Our site speed increased dramatically after their optimization work. Highly recommend their services.
                    </p>
                  </div>
                </div>
              </div>

              {/* Review Card 5 */}
              <div className="bg-white rounded-xl shadow-lg p-6 w-80 flex-shrink-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in-up animate-delay-500">
                <div className="flex items-start space-x-4">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face&auto=format" 
                    alt="David Martinez" 
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <div className="flex text-[#b8860b]">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                      </div>
                      <span className="ml-2 text-xs text-gray-500">Verified Google Review</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1">David Martinez</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      Our e-commerce platform exceeded all expectations. Sales increased 40% in the first month.
                    </p>
                  </div>
                </div>
              </div>

              {/* Review Card 6 */}
              <div className="bg-white rounded-xl shadow-lg p-6 w-80 flex-shrink-0 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in-up animate-delay-600">
                <div className="flex items-start space-x-4">
                  <img 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face&auto=format" 
                    alt="Lisa Anderson" 
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <div className="flex text-[#b8860b]">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l2.8-2.034a1 1 0 011.175 0l2.8 2.034c.784.57 1.838-.197 1.538-1.118l-1.07-3.292a1 1 0 00-.364-1.118L16.453 7.91c-.784-.57-.784-1.91 0-2.48l2.8-2.034c.784-.57.283-1.81-.588-1.81h-3.462a1 1 0 01-.95-.69L9.049 2.927z"/>
                        </svg>
                      </div>
                      <span className="ml-2 text-xs text-gray-500">Verified Google Review</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1">Lisa Anderson</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      The maintenance team keeps everything running smoothly. Worth every penny for peace of mind.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About MLR Mainline Randy Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <div className="opacity-0 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-6">
                About MLR Mainline Randy
              </h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-6">
                  MLR Mainline Randy specializes in crafting sophisticated digital solutions that drive business growth. We design and develop high-performance websites, web applications, and digital platforms for businesses, brands, and professionals who demand excellence.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Our approach combines clean design principles with robust development practices to deliver digital experiences that perform. Every project is built with meticulous attention to detail, ensuring optimal functionality, user experience, and measurable results.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  From concept to deployment, we maintain the highest standards of quality and professionalism. Our focus remains on creating digital solutions that not only look exceptional but also serve their intended purpose effectively—helping our clients achieve their business objectives with confidence.
                </p>
              </div>
            </div>

            {/* Visual Area */}
            <div className="relative opacity-0 animate-fade-in animate-delay-200">
              <div className="absolute inset-0 bg-gradient-to-br from-[#2d4a2b]/10 to-[#4a3c6d]/10 rounded-2xl"></div>
              <div className="relative bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d] rounded-2xl p-12 h-full min-h-[400px] flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="mb-8">
                    <div className="w-20 h-20 mx-auto bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="text-2xl font-serif font-light mb-4">Digital Excellence</h3>
                  <p className="text-white/90 max-w-sm mx-auto">
                    Where sophisticated design meets powerful development
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16 opacity-0 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-6">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our streamlined process ensures your project is delivered efficiently and effectively
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {/* Step 1 */}
            <div className="text-center opacity-0 animate-fade-in-up animate-delay-100">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Consultation</h3>
              <p className="text-gray-600 text-sm">We discuss your goals and requirements</p>
            </div>

            {/* Step 2 */}
            <div className="text-center opacity-0 animate-fade-in-up animate-delay-200">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Planning & Strategy</h3>
              <p className="text-gray-600 text-sm">We create a detailed project roadmap</p>
            </div>

            {/* Step 3 */}
            <div className="text-center opacity-0 animate-fade-in-up animate-delay-300">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Design & Development</h3>
              <p className="text-gray-600 text-sm">We build your solution with precision</p>
            </div>

            {/* Step 4 */}
            <div className="text-center opacity-0 animate-fade-in-up animate-delay-400">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Launch</h3>
              <p className="text-gray-600 text-sm">We deploy your project to the world</p>
            </div>

            {/* Step 5 */}
            <div className="text-center opacity-0 animate-fade-in-up animate-delay-500">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d] rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Ongoing Support</h3>
              <p className="text-gray-600 text-sm">We maintain and optimize your success</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call-To-Action Section */}
      <section className="py-24 bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d]">
        <div className="container">
          <div className="text-center max-w-4xl mx-auto opacity-0 animate-fade-in">
            <h2 className="text-4xl md:text-6xl font-serif font-light text-white mb-6">
              Start Your Project with Confidence
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-12 leading-relaxed">
              Transform your digital presence with a team that delivers exceptional results. 
              Let's build something remarkable together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-white text-[#2d4a2b] font-semibold rounded-lg hover:bg-gray-100 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Get Started
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-transparent text-white font-semibold rounded-lg border-2 border-white hover:bg-white hover:text-[#2d4a2b] transform hover:-translate-y-1 transition-all duration-300"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16 opacity-0 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-6">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to start your project? We're here to help bring your vision to life
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="opacity-0 animate-fade-in-up animate-delay-200">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d4a2b] focus:border-transparent transition-all duration-200"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d4a2b] focus:border-transparent transition-all duration-200"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2d4a2b] focus:border-transparent transition-all duration-200 resize-none"
                    placeholder="Tell us about your project..."
                    required
                  />
                </div>
                {submitStatus === 'success' && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                    Thank you! Your message has been sent successfully.
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                    Oops! Something went wrong. Please try again.
                  </div>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 bg-gradient-to-r from-[#2d4a2b] to-[#4a3c6d] text-white font-semibold rounded-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="opacity-0 animate-fade-in-up animate-delay-300">
              <div className="bg-gray-50 rounded-2xl p-8 h-full">
                <h3 className="text-2xl font-serif font-light text-gray-900 mb-6">
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d] rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                      <a 
                        href="mailto:contact@mlrmainline.com" 
                        className="text-gray-600 hover:text-[#2d4a2b] transition-colors"
                      >
                        contact@mlrmainline.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d] rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                      <a 
                        href="tel:+15551234567" 
                        className="text-gray-600 hover:text-[#2d4a2b] transition-colors"
                      >
                        +1 (555) 123-4567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d] rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">WhatsApp</h4>
                      <a 
                        href="https://wa.me/15551234567" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-[#2d4a2b] transition-colors"
                      >
                        +1 (555) 123-4567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d] rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Business Hours</h4>
                      <p className="text-gray-600">Monday - Friday: 9AM - 6PM EST</p>
                      <p className="text-gray-600">Weekend: By appointment</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    We typically respond to inquiries within 24 hours. For urgent matters, please call us directly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
