"use client";

import { useParams } from "next/navigation";

const serviceData = {
  "web-development": {
    title: "Web Development",
    subtitle: "Custom websites and web applications built to scale",
    description: "We create stunning, high-performance websites and web applications that drive business growth. Our expert development team uses cutting-edge technologies to deliver solutions that are both beautiful and functional.",
    sections: [
      {
        title: "What We Build",
        content: "Custom websites, web applications, e-commerce platforms, and enterprise solutions tailored to your specific needs."
      },
      {
        title: "Our Process",
        content: "We follow a comprehensive development process from discovery and planning to design, development, testing, and deployment."
      },
      {
        title: "Technologies We Use",
        content: "React, Next.js, Node.js, Python, TypeScript, and modern frameworks to ensure scalability and performance."
      }
    ],
    items: [
      "Responsive Design",
      "Performance Optimization",
      "SEO Best Practices",
      "Security Implementation",
      "Scalable Architecture",
      "Ongoing Support"
    ]
  },
  "performance-optimization": {
    title: "Performance Optimization",
    subtitle: "Speed up your website and improve user experience",
    description: "Transform your website's performance with our comprehensive optimization services. We analyze, identify bottlenecks, and implement solutions that dramatically improve load times and user experience.",
    sections: [
      {
        title: "Performance Analysis",
        content: "Comprehensive audit of your website's performance metrics, including Core Web Vitals, load times, and user experience factors."
      },
      {
        title: "Optimization Strategies",
        content: "Image optimization, code minification, caching strategies, lazy loading, and server-side optimizations."
      },
      {
        title: "Monitoring & Maintenance",
        content: "Continuous performance monitoring and regular maintenance to ensure optimal performance over time."
      }
    ],
    items: [
      "Page Speed Optimization",
      "Image Compression",
      "Code Minification",
      "Browser Caching",
      "CDN Implementation",
      "Database Optimization"
    ]
  },
  "automation-systems": {
    title: "Automation Systems",
    subtitle: "Streamline your business processes with smart automation",
    description: "Automate repetitive tasks and streamline your business operations with intelligent automation solutions. We help you save time, reduce errors, and focus on what matters most.",
    sections: [
      {
        title: "Process Automation",
        content: "Identify and automate manual processes to improve efficiency and reduce human error."
      },
      {
        title: "Integration Solutions",
        content: "Connect your existing tools and systems to create seamless workflows and data flow."
      },
      {
        title: "Custom Workflows",
        content: "Design and implement custom automation workflows tailored to your specific business needs."
      }
    ],
    items: [
      "Workflow Automation",
      "Data Integration",
      "API Development",
      "Process Mapping",
      "Task Automation",
      "Reporting Systems"
    ]
  },
  "ecommerce-solutions": {
    title: "E-commerce Solutions",
    subtitle: "Build and scale your online store with expert solutions",
    description: "Create powerful e-commerce experiences that drive sales and delight customers. From startup stores to enterprise platforms, we build solutions that grow with your business.",
    sections: [
      {
        title: "Store Development",
        content: "Custom e-commerce websites built with the latest technologies and best practices for online retail."
      },
      {
        title: "Payment Integration",
        content: "Secure payment gateway integration and comprehensive checkout experiences for your customers."
      },
      {
        title: "Inventory Management",
        content: "Integrated inventory management systems that sync across all your sales channels."
      }
    ],
    items: [
      "Shopping Cart Development",
      "Payment Gateway Integration",
      "Inventory Management",
      "Order Processing",
      "Customer Accounts",
      "Analytics & Reporting"
    ]
  },
  "digital-strategy": {
    title: "Digital Strategy",
    subtitle: "Strategic planning for your digital transformation",
    description: "Develop comprehensive digital strategies that align with your business goals and drive measurable results. We help you navigate the digital landscape with confidence.",
    sections: [
      {
        title: "Strategic Planning",
        content: "Comprehensive analysis of your current digital presence and development of forward-thinking strategies."
      },
      {
        title: "Market Research",
        content: "In-depth market analysis and competitor research to identify opportunities and challenges."
      },
      {
        title: "Implementation Roadmap",
        content: "Detailed implementation plans with clear milestones and measurable success metrics."
      }
    ],
    items: [
      "Digital Audits",
      "Competitive Analysis",
      "Market Research",
      "Strategy Development",
      "Implementation Planning",
      "Performance Tracking"
    ]
  },
  "maintenance-support": {
    title: "Maintenance & Support",
    subtitle: "Ongoing support to keep your digital assets running",
    description: "Ensure your digital assets remain secure, up-to-date, and performing optimally with our comprehensive maintenance and support services.",
    sections: [
      {
        title: "Regular Maintenance",
        content: "Scheduled updates, security patches, and performance monitoring to keep your systems running smoothly."
      },
      {
        title: "Technical Support",
        content: "Responsive technical support to address issues quickly and minimize downtime."
      },
      {
        title: "Performance Monitoring",
        content: "Continuous monitoring of your systems to identify and resolve potential issues before they impact users."
      }
    ],
    items: [
      "Security Updates",
      "Performance Monitoring",
      "Bug Fixes",
      "Content Updates",
      "Backup Management",
      "24/7 Support"
    ]
  }
};

export default function ServicePage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const service = serviceData[slug as keyof typeof serviceData];

  if (!service) {
    return (
      <div className="min-h-screen bg-[#fafaf9] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-serif font-light text-[#2d4a2b] mb-6">Service Not Found</h1>
          <p className="text-xl text-[#6b7280] mb-8">The service you're looking for doesn't exist.</p>
          <a href="/" className="btn-primary">Return Home</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafaf9]">
      {/* Luxury Breadcrumb */}
      <nav className="bg-white border-b border-[#e5e5e3]">
        <div className="container py-6">
          <div className="flex items-center space-x-3 text-sm">
            <a href="/" className="text-[#6b7280] hover:text-[#2d4a2b] transition-colors">Home</a>
            <span className="text-[#9ca3af]">/</span>
            <a href="/#services" className="text-[#6b7280] hover:text-[#2d4a2b] transition-colors">Services</a>
            <span className="text-[#9ca3af]">/</span>
            <span className="text-[#1a1a1a] font-medium">{service.title}</span>
          </div>
        </div>
      </nav>

      {/* Luxury Service Header */}
      <section className="bg-white py-20">
        <div className="container">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-serif font-light text-[#2d4a2b] mb-8 leading-tight">
              {service.title}
            </h1>
            <p className="text-2xl text-[#6b7280] mb-12 leading-relaxed">
              {service.subtitle}
            </p>
            <p className="text-xl text-[#1a1a1a] leading-relaxed max-w-3xl">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      {/* Luxury Service Sections */}
      <section className="py-20 bg-[#fafaf9]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {service.sections.map((section, index) => (
              <div key={index} className="luxury-card">
                <h3 className="text-2xl font-serif font-light text-[#2d4a2b] mb-6">
                  {section.title}
                </h3>
                <p className="text-[#6b7280] leading-relaxed">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Features List */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-light text-[#2d4a2b] mb-6">
              What's Included
            </h2>
            <p className="text-xl text-[#6b7280] max-w-3xl mx-auto leading-relaxed">
              Comprehensive features and deliverables included in this premium service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {service.items.map((item, index) => (
              <div key={index} className="flex items-center space-x-4 bg-[#fafaf9] rounded-lg p-6 border border-[#e5e5e3] luxury-card">
                <div className="flex-shrink-0 w-8 h-8 bg-[#2d4a2b] rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-[#1a1a1a] font-medium text-lg">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#2d4a2b] to-[#4a3c6d]">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-light text-white mb-8">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Contact us today to discuss how this premium service can help transform your business
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="/#contact" className="btn-primary bg-white text-[#2d4a2b] hover:bg-[#fafaf9] px-8 py-4 text-lg inline-block text-center">
              Get Started
            </a>
            <a href="/#services" className="btn-secondary border-white text-white hover:bg-white hover:text-[#2d4a2b] px-8 py-4 text-lg inline-block text-center">
              Learn More
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
