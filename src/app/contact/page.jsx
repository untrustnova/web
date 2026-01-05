"use client";

import { IconBrandGithub, IconBrandInstagram, IconBrandLinkedin, IconMail, IconPhone } from "@tabler/icons-react";
import { Send, Cherry, FileQuestionMark } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log("Form submitted:", formData);
    alert("Thank you for your message :vv");
    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  const faqItems = [
    {
      question: "What are the basic features?",
      answer: "Our platform offers secure authentication, real-time collaboration, customizable workflows, and comprehensive analytics to streamline your business processes."
    },
    {
      question: "How do I get started?",
      answer: "Simply sign up for a free account, complete your profile setup, and follow our onboarding guide. You can start using basic features immediately."
    },
    {
      question: "What support options are available?",
      answer: "We offer 24/7 email support, live chat during business hours, comprehensive documentation, and weekly webinars for all our customers."
    }
  ];

  const socialLinks = [
    { icon: IconBrandGithub, href: "https://github.com/untrustnova", label: "GitHub" },
    { icon: IconBrandLinkedin, href: "https://linkedin.com/company/untrustnova", label: "LinkedIn" },
    { icon: IconBrandInstagram, href: "https://instagram.com/untrustnova", label: "Instagram" }
  ];

  return (
    <div className="min-h-[calc(100dvh-140px)] bg-linear-to-br from-red-50 via-white to-red-50 dark:bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-sky-300 rotate-45"></div>
        <div className="absolute bottom-20 right-16 w-16 h-16 border-2 border-sky-300 rotate-45"></div>
        <div className="absolute top-1/3 right-1/4 w-12 h-12 border-2 border-sky-300 rotate-45"></div>
        <div className="absolute bottom-1/4 left-1/3 w-24 h-24 border-2 border-sky-300 rotate-45"></div>
      </div>

        {/* DUMP ELEMENTS  */}
      {/* <div className="absolute top-20 left-10 opacity-20">
        <Cherry className="w-8 h-8 text-sky-400" />
      </div>
      <div className="absolute bottom-40 right-20 opacity-20">
        <Cherry className="w-6 h-6 text-red-400" />
      </div>
      <div className="absolute top-1/2 left-20 opacity-20">
        <Cherry className="w-10 h-10 text-red-400" />
      </div> */}

      <div className="w-full max-w-6xl mx-auto py-12 px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-white shadow-lg p-3 border-4 border-sky-200 relative">
            {/* <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full animate-pulse"></div> */}
            <Image
              width={112}
              height={112}
              alt=""
              src="https://raw.githubusercontent.com/untrustnova/.github/main/icon.webp"
              className="rounded-full"
            />
          </div>
          <h1 className="text-5xl font-bold text-black mb-6 font-serif">
            お問い合わせ
          </h1>
          <p className="text-xl text-blackmax-w-2xl mx-auto leading-relaxed">
            ご連絡をお待ちしております。メッセージをお送りいただければ、できるだけ早くご返信いたします。
          </p>
          <div className="w-24 h-1 bg-sky-500 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-2xl border-2 border-red-100 dark:border-sky-900 p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-sky-500 opacity-10 rounded-full -translate-y-10 translate-x-10"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-sky-400 opacity-10 rounded-full translate-y-8 -translate-x-8"></div>
            
            <div className="flex items-center gap-4 mb-8 relative">
              <div className="p-3 bg-sky-300 0 rounded-full shadow-lg">
                <IconMail className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white font-serif">
                ご用件をお聞かせください
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 relative">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label 
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 font-serif"
                  >
                    お名前 *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="山田 太郎"
                    className="w-full px-4 py-4 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300 shadow-inner"
                  />
                </div>

                <div className="space-y-3">
                  <label 
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 font-serif"
                  >
                    メールアドレス *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="yamada@example.com"
                    className="w-full px-4 py-4 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300 shadow-inner"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label 
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 font-serif"
                >
                  電話番号
                </label>
                <div className="relative">
                  <IconPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="090-1234-5678"
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300 shadow-inner"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label 
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 font-serif"
                >
                  メッセージ *
                </label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="ご用件の詳細をご記入ください..."
                  className="w-full px-4 py-4 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-none transition-all duration-300 shadow-inner"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-5 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-2xl hover:shadow-3xl relative overflow-hidden group font-serif text-lg"
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                {isSubmitting ? (
                  <>
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    送信中...
                  </>
                ) : (
                  <>
                    <Send className="w-6 h-6" />
                    メッセージを送信
                  </>
                )}
              </button>
            </form>

            <div className="mt-10 pt-8 border-t-2 border-sky-400">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 text-center font-serif">
                またはソーシャルメディアでご連絡ください
              </p>
              <div className="flex justify-center gap-6">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-white/50 dark:bg-gray-700/50 rounded-xl hover:bg-red-100 dark:hover:bg-red-900 transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl group border-2 border-transparent hover:border-red-200 dark:hover:border-red-800"
                    aria-label={label}
                  >
                    <Icon className="w-7 h-7 text-gray-600 dark:text-gray-400 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-sky-100 dark:bg-black rounded-full shadow-lg">
                <FileQuestionMark className="w-7 h-7 text-white dark:text-shadow-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 font-serif">
                よくある質問
              </h2>
            </div>

            {faqItems.map((item, index) => (
              <div
                key={index}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-sky-400 dark:border-sky-900 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-sky-500 dark:hover:border-sky-800"
              >
                <details className="group">
                  <summary className="flex cursor-pointer items-center justify-between p-6 bg-white/50 dark:bg-gray-800/50 hover:bg-sky-50 dark:hover:bg-sky-900/30 transition-colors duration-300 list-none group">
                    <span className="font-semibold text-gray-900 dark:text-white pr-6 text-lg font-serif">
                      {item.question}
                    </span>
                    <svg
                      className="size-6 shrink-0 text-white group-open:rotate-180 transition-transform duration-300"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-6 pt-4 border-t-2 border-sky-400 bg-sky-300/30 dark:bg-sky-900/20">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed font-serif">
                      {item.answer}
                    </p>
                  </div>
                </details>
              </div>
            ))}

            {/* Contact Info - Japanese Style */}
            <div className="bg-sky-700 rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-6 font-serif">緊急のご用件ですか？</h3>
                <div className="space-y-4">
                  <p className="flex items-center gap-4 text-lg">
                    <IconMail className="w-6 h-6 text-gray-200" />
                    <span>hello@untrustnova.com</span>
                  </p>
                  <p className="flex items-center gap-4 text-lg">
                    <IconPhone className="w-6 h-6 text-gray-200" />
                    <span>+62 8124 5678 910</span>
                  </p>
                  <p className="text-sky-100 text-sm mt-6 font-serif">
                    サポートチームは月曜日から金曜日、9:00〜18:00（日本時間）で対応しております
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}