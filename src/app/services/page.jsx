"use client";

import { CloudyIcon, DatabaseIcon, CameraIcon, Globe2Icon, CodeIcon, ServerIcon, PaletteIcon, ShieldIcon } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      icon: <CloudyIcon />,
      title: "Digital Services",
      description: "End-to-end digital solutions that transform your business processes and enhance user experiences.",
      features: ["Web Applications", "Mobile Apps", "Progressive Web Apps", "Desktop Applications"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <DatabaseIcon />,
      title: "API Development",
      description: "Robust and scalable API solutions with comprehensive documentation and security.",
      features: ["REST APIs", "GraphQL", "WebSocket", "Real-time Data"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <CameraIcon />,
      title: "Content Creation",
      description: "Engaging content production for digital platforms with focus on education and entertainment.",
      features: ["Video Production", "Technical Writing", "Social Media Content", "Educational Material"],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Globe2Icon />,
      title: "Web Development",
      description: "Modern, responsive websites built with cutting-edge technologies for optimal performance.",
      features: ["Next.js/React", "Performance Optimization", "SEO Friendly", "Accessibility"],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <CodeIcon />,
      title: "Software Consulting",
      description: "Expert guidance on technology decisions, architecture, and development processes.",
      features: ["Tech Stack Selection", "Architecture Design", "Code Reviews", "Best Practices"],
      color: "from-indigo-500 to-blue-500"
    },
    {
      icon: <ServerIcon />,
      title: "DevOps & Infrastructure",
      description: "Complete infrastructure setup and automation for seamless deployment and scaling.",
      features: ["CI/CD Pipelines", "Cloud Infrastructure", "Monitoring", "Containerization"],
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <PaletteIcon />,
      title: "UI/UX Design",
      description: "User-centered design solutions that combine aesthetics with exceptional usability.",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: <ShieldIcon />,
      title: "Security Solutions",
      description: "Comprehensive security measures to protect your applications and data.",
      features: ["Security Audits", "Penetration Testing", "Data Encryption", "Compliance"],
      color: "from-red-500 to-purple-500"
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10">
            We provide comprehensive digital solutions that help businesses and creators bring their ideas to life.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group relative bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} text-white mb-6`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <div className="space-y-2 mb-8">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-3"></div>
                    {feature}
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 group/link"
              >
                <span>Get started with {service.title}</span>
                <svg className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Let's discuss how we can help bring your vision to life with our expert services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-3.5 bg-white text-blue-600 rounded-full font-semibold hover:shadow-2xl transition-all duration-300"
            >
              Start a Project
            </Link>
            <Link
              href="/team"
              className="px-8 py-3.5 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-all duration-300"
            >
              Meet Our Team
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}