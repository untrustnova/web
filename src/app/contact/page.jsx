"use client";

import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconMail,
  IconPhone,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { FileQuestion, Send } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you shortly.");
    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  const faqItems = [
    {
      question: "What digital services do you specialize in?",
      answer:
        "We specialize in custom website development (Next.js/React), mobile app development (React Native), network architectures, cloud hosting layouts, graphic branding, and 3D animations.",
    },
    {
      question: "How long does a typical web project take?",
      answer:
        "A standard corporate portfolio website takes approximately 2 to 4 weeks from design draft to server deployment. Custom applications and databases with extensive dashboards may take 6 to 12 weeks.",
    },
    {
      question: "Do you offer server hosting and network maintenance?",
      answer:
        "Yes, we design secure network systems, configure servers, manage databases, and offer ongoing monitoring and support packages to keep your infrastructure online.",
    },
  ];

  const socialLinks = [
    {
      icon: IconBrandGithub,
      href: "https://github.com/untrustnova",
      label: "GitHub",
    },
    { icon: IconBrandLinkedin, href: "#", label: "LinkedIn" },
    { icon: IconBrandInstagram, href: "#", label: "Instagram" },
  ];

  const emailTarget = atob("dW50cnVzdG5vdmEyNUBnbWFpbC5jb20="); // untrustnova25@gmail.com

  return (
    <div className="min-h-screen bg-white dark:bg-[#080b11] relative overflow-hidden py-14">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 image-dot opacity-[0.15] -z-10"></div>

      <div className="w-full max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-light dark:bg-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
            Get In Touch
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-black">
            Contact <span className="text-primary">Us</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-sans leading-relaxed">
            Let us know about your project details or inquiries. Our team will
            review and respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border p-6 shadow-sm space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-primary/5 rounded-lg text-primary">
                <IconMail className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-brand-black font-heading">
                Tell Us About Your Project
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="block text-[10px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 font-sans"
                  >
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 rounded-lg border border-brand-border bg-brand-gray/20 dark:bg-black/30 text-brand-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-sans transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-[10px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 font-sans"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-brand-border bg-brand-gray/20 dark:bg-black/30 text-brand-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-sans transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="block text-[10px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 font-sans"
                >
                  Phone Number (Optional)
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +62 812..."
                  className="w-full px-4 py-2.5 rounded-lg border border-brand-border bg-brand-gray/20 dark:bg-black/30 text-brand-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-sans transition-all"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="block text-[10px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 font-sans"
                >
                  Your Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us details about your project scope, timeline, and requirements..."
                  className="w-full px-4 py-2.5 rounded-lg border border-brand-border bg-brand-gray/20 dark:bg-black/30 text-brand-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm font-sans resize-none transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-black hover:bg-primary hover:text-white dark:bg-white dark:text-black dark:hover:bg-primary dark:hover:text-white text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand-black/5 disabled:opacity-50 disabled:cursor-not-allowed font-heading text-sm"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent dark:border-[#0b0f19] dark:border-t-transparent rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>

            <div className="pt-5 border-t border-brand-border/60 text-center space-y-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 font-sans">
                Connect via Social Channels
              </p>
              <div className="flex justify-center gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-brand-gray dark:bg-brand-gray/60 border border-brand-border/60 rounded-full flex items-center justify-center text-gray-500 hover:text-white hover:bg-brand-black dark:hover:bg-white dark:hover:text-black transition-colors duration-150"
                    aria-label={label}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* FAQ & Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-5"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-primary/5 rounded-lg text-primary">
                <FileQuestion className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-brand-black font-heading">
                Frequently Asked Questions
              </h2>
            </div>

            {faqItems.map((item) => (
              <div
                key={item.question}
                className="bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border overflow-hidden transition-all duration-300"
              >
                <details className="group">
                  <summary className="flex cursor-pointer items-center justify-between p-4.5 bg-white dark:bg-brand-gray/20 hover:bg-brand-gray/40 dark:hover:bg-brand-gray/30 transition-colors list-none">
                    <span className="font-semibold text-brand-black dark:text-white pr-6 text-sm font-sans text-left">
                      {item.question}
                    </span>
                    <svg
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-gray-400 group-open:rotate-180 transition-transform duration-250 shrink-0"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </summary>
                  <div className="px-4.5 pb-4.5 pt-2 border-t border-brand-border/60 bg-brand-gray/10">
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans text-left">
                      {item.answer}
                    </p>
                  </div>
                </details>
              </div>
            ))}

            {/* Direct Contact Details */}
            <div className="bg-[#0b0f19] dark:bg-[#111622] border border-gray-800/40 dark:border-brand-border/40 rounded-xl p-6 text-white relative overflow-hidden text-left">
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative z-10 space-y-4">
                <h3 className="text-base font-bold font-heading">
                  Urgent inquiry?
                </h3>
                <div className="space-y-3.5">
                  <a
                    href={`mailto:${emailTarget}`}
                    className="flex items-center gap-3 text-sm cursor-pointer hover:text-primary transition-colors font-sans"
                  >
                    <IconMail className="w-4.5 h-4.5 text-gray-400 shrink-0" />
                    <span>{emailTarget}</span>
                  </a>
                  <div className="flex items-center gap-3 text-sm text-gray-300 font-sans">
                    <IconPhone className="w-4.5 h-4.5 text-gray-400 shrink-0" />
                    <span>+62 8124 5678 910</span>
                  </div>
                  <p className="text-[11px] text-gray-400 font-sans pt-2 border-t border-gray-800 leading-relaxed">
                    Our support team generally reviews incoming requests Monday
                    to Friday, 9:00 - 18:00 (GMT+7) and responds within 24
                    hours.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
