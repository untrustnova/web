"use client";

import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconMail,
  IconPhone,
} from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle,
  ExternalLinkIcon,
  FileQuestion,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../../lib/LanguageContext";
import { translations } from "../../lib/translations";

// ── Configuration ─────────────────────────────────────────────
// Replace with the actual WhatsApp number (digits only, include country code)
const WHATSAPP_NUMBER = "628124567891";
const emailTarget = atob("dW50cnVzdG5vdmEyNUBnbWFpbC5jb20="); // untrustnova25@gmail.com

export default function ContactPage() {
  const { lang } = useLanguage();
  const t = translations[lang].contact;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null | 'success' | 'error'
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    // Clear error on type
    if (fieldErrors[id]) {
      setFieldErrors((prev) => ({ ...prev, [id]: "" }));
    }
  };

  const validate = () => {
    const errors = {};
    if (!formData.name.trim())
      errors.name = lang === "id" ? "Nama wajib diisi." : "Name is required.";
    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      errors.email =
        lang === "id" ? "Email tidak valid." : "Invalid email address.";
    }
    if (!formData.message.trim())
      errors.message =
        lang === "id" ? "Pesan wajib diisi." : "Message is required.";
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Build a clean WhatsApp message
      const message = [
        `*[Novarsity] ${lang === "id" ? "Permintaan Proyek" : "Project Inquiry"}*`,
        "",
        `*${lang === "id" ? "Nama" : "Name"}:* ${formData.name}`,
        `*Email:* ${formData.email}`,
        formData.phone
          ? `*${lang === "id" ? "Telepon" : "Phone"}:* ${formData.phone}`
          : null,
        "",
        `*${lang === "id" ? "Pesan" : "Message"}:*`,
        formData.message,
      ]
        .filter((line) => line !== null)
        .join("\n");

      // Brief loading UX delay
      await new Promise((resolve) => setTimeout(resolve, 600));

      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer",
      );

      setSubmitStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 8000);
    }
  };

  const faqItems = [
    { question: t.faqs[0].q, answer: t.faqs[0].a },
    { question: t.faqs[1].q, answer: t.faqs[1].a },
    { question: t.faqs[2].q, answer: t.faqs[2].a },
  ];

  const socialLinks = [
    {
      icon: IconBrandGithub,
      href: "https://github.com/untrustnova",
      label: "GitHub",
      active: true,
    },
    {
      icon: IconBrandInstagram,
      href: "https://instagram.com/untrustnova",
      label: "Instagram",
      active: true,
    },
  ];

  const inputClass = (field) =>
    `w-full px-4 py-2.5 rounded-lg border bg-brand-gray/20 dark:bg-black/30 text-brand-black dark:text-foreground placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary/25 focus:border-primary text-sm font-sans transition-all ${
      fieldErrors[field]
        ? "border-red-400 dark:border-red-500/60 focus:ring-red-400/20 focus:border-red-400"
        : "border-brand-border"
    }`;

  return (
    <div className="min-h-screen bg-background relative overflow-hidden py-14">
      <div className="absolute inset-0 image-dot opacity-[0.15] -z-10" />

      <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-light dark:bg-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
            {t.subtitle}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-brand-black">
            {lang === "id" ? (
              <>
                Hubungi <span className="text-primary">Kami</span>
              </>
            ) : (
              <>
                Contact <span className="text-primary">Us</span>
              </>
            )}
          </h1>
          <p className="text-sm sm:text-base text-foreground/70 max-w-2xl mx-auto font-sans leading-relaxed">
            {t.desc}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border p-6 shadow-sm space-y-5"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-primary/8 rounded-lg text-primary">
                <IconBrandWhatsapp className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-brand-black font-heading">
                  {t.cardTitle}
                </h2>
                <p className="text-[11px] text-foreground/50 font-sans mt-0.5">
                  {lang === "id"
                    ? "Pesan Anda akan dibuka di WhatsApp."
                    : "Your message will open directly in WhatsApp."}
                </p>
              </div>
            </div>

            {/* Toast Notification */}
            <AnimatePresence>
              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.97 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 font-sans">
                      {lang === "id" ? "WhatsApp terbuka!" : "WhatsApp opened!"}
                    </p>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400/80 font-sans mt-0.5">
                      {lang === "id"
                        ? "Pesan Anda sudah disiapkan di WhatsApp. Tekan kirim untuk menghubungi tim kami."
                        : "Your message is ready in WhatsApp. Hit send to reach our team."}
                    </p>
                  </div>
                </motion.div>
              )}
              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.97 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20"
                >
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <p className="text-sm text-red-600 dark:text-red-400 font-sans">
                    {lang === "id"
                      ? "Terjadi kesalahan. Silakan coba lagi."
                      : "Something went wrong. Please try again."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="block text-[10px] font-semibold uppercase tracking-wider text-foreground/60 font-sans"
                  >
                    {t.labelName} *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.placeholderName}
                    className={inputClass("name")}
                    aria-describedby={
                      fieldErrors.name ? "name-error" : undefined
                    }
                  />
                  {fieldErrors.name && (
                    <p
                      id="name-error"
                      className="text-[10px] text-red-500 font-sans mt-0.5"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="block text-[10px] font-semibold uppercase tracking-wider text-foreground/60 font-sans"
                  >
                    {t.labelEmail} *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.placeholderEmail}
                    className={inputClass("email")}
                    aria-describedby={
                      fieldErrors.email ? "email-error" : undefined
                    }
                  />
                  {fieldErrors.email && (
                    <p
                      id="email-error"
                      className="text-[10px] text-red-500 font-sans mt-0.5"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="phone"
                  className="block text-[10px] font-semibold uppercase tracking-wider text-foreground/60 font-sans"
                >
                  {t.labelPhone}{" "}
                  <span className="normal-case font-normal text-foreground/40">
                    ({lang === "id" ? "Opsional" : "Optional"})
                  </span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t.placeholderPhone}
                  className={inputClass("phone")}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="block text-[10px] font-semibold uppercase tracking-wider text-foreground/60 font-sans"
                >
                  {t.labelMessage} *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.placeholderMessage}
                  className={`${inputClass("message")} resize-none`}
                  aria-describedby={
                    fieldErrors.message ? "message-error" : undefined
                  }
                />
                {fieldErrors.message && (
                  <p
                    id="message-error"
                    className="text-[10px] text-red-500 font-sans mt-0.5"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                id="contact-submit-btn"
                disabled={isSubmitting}
                className="w-full bg-[#25d366] hover:bg-[#20bd5a] text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#25d366]/20 disabled:opacity-50 disabled:cursor-not-allowed font-heading text-sm"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>{t.submitting}</span>
                  </>
                ) : (
                  <>
                    <IconBrandWhatsapp className="w-4.5 h-4.5" />
                    <span>
                      {lang === "id"
                        ? "Kirim via WhatsApp"
                        : "Send via WhatsApp"}
                    </span>
                    <ExternalLinkIcon className="w-3 h-3 opacity-60" />
                  </>
                )}
              </button>
            </form>

            {/* Social Links */}
            <div className="pt-4 border-t border-brand-border/60 text-center space-y-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-foreground/50 font-sans">
                {lang === "id"
                  ? "Terhubung via Sosial Media"
                  : "Connect via Social Channels"}
              </p>
              <div className="flex justify-center gap-3">
                {socialLinks.map(({ icon: Icon, href, label, active }) =>
                  active ? (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-brand-gray dark:bg-brand-gray/60 border border-brand-border/60 rounded-full flex items-center justify-center text-foreground/60 hover:text-white hover:bg-primary hover:border-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label={label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ) : (
                    <span
                      key={label}
                      className="w-8 h-8 bg-brand-gray/50 dark:bg-brand-gray/30 border border-brand-border/40 rounded-full flex items-center justify-center text-gray-300 dark:text-gray-600 cursor-not-allowed opacity-50"
                      title={`${label} — Coming soon`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  ),
                )}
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
              <div className="p-2.5 bg-primary/8 rounded-lg text-primary">
                <FileQuestion className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-brand-black font-heading">
                {t.faqTitle}
              </h2>
            </div>

            {faqItems.map((item) => (
              <div
                key={item.question}
                className="bg-white dark:bg-brand-gray/40 rounded-xl border border-brand-border overflow-hidden"
              >
                <details className="group">
                  <summary className="flex cursor-pointer items-center justify-between p-4.5 hover:bg-brand-gray/40 dark:hover:bg-brand-gray/30 transition-colors list-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset">
                    <span className="font-semibold text-brand-black dark:text-white pr-6 text-sm font-sans text-left">
                      {item.question}
                    </span>
                    <svg
                      aria-hidden="true"
                      className="w-3.5 h-3.5 text-foreground/40 group-open:rotate-180 group-open:text-primary transition-transform duration-250 shrink-0"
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
                  <div className="px-4.5 pb-4.5 pt-3 border-t border-brand-border/60 bg-brand-gray/10">
                    <p className="text-xs text-foreground/60 leading-relaxed font-sans text-left">
                      {item.answer}
                    </p>
                  </div>
                </details>
              </div>
            ))}

            {/* Direct Contact Card */}
            <div
              className="rounded-xl p-6 text-white relative overflow-hidden text-left"
              style={{
                background: "linear-gradient(135deg, #0e2540 0%, #0b1e35 100%)",
              }}
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 space-y-4">
                <h3 className="text-base font-bold font-heading">
                  {lang === "id" ? "Pertanyaan Mendesak?" : "Urgent inquiry?"}
                </h3>
                <div className="space-y-3.5">
                  <a
                    href={`mailto:${emailTarget}`}
                    className="flex items-center gap-3 text-sm hover:text-primary transition-colors font-sans text-white/80"
                  >
                    <IconMail className="w-4.5 h-4.5 text-white/40 shrink-0" />
                    <span>{emailTarget}</span>
                  </a>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm hover:text-[#25d366] transition-colors font-sans text-white/80"
                  >
                    <IconBrandWhatsapp className="w-4.5 h-4.5 text-white/40 shrink-0" />
                    <span>+62 8124 5678 910</span>
                  </a>
                  <a
                    href={`tel:+628124567891`}
                    className="flex items-center gap-3 text-sm hover:text-primary transition-colors font-sans text-white/80"
                  >
                    <IconPhone className="w-4.5 h-4.5 text-white/40 shrink-0" />
                    <span>+62 8124 5678 910</span>
                  </a>
                  <p className="text-[11px] text-white/40 font-sans pt-2 border-t border-white/10 leading-relaxed">
                    {lang === "id"
                      ? "Tim kami meninjau permintaan masuk Senin hingga Jumat, 09.00–18.00 (GMT+7) dan merespons dalam 24 jam."
                      : "Our team reviews incoming requests Monday to Friday, 9:00–18:00 (GMT+7) and responds within 24 hours."}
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
