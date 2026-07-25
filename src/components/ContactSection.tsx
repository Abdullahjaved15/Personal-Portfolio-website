import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Phone, ExternalLink, Send, Copy, Check, Sparkles, MessageSquare, MessageCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const formData = new FormData(e.currentTarget);
      formData.append("access_key", "9509af40-9f5f-4609-89ff-69b0c0a8a8d7");
      
      const roleDesc = formState.subject.trim() || "Not specified";
      formData.set("role_description", roleDesc);
      formData.append("subject", `Portfolio Inquiry: ${roleDesc} (from ${formState.name})`);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();
      if (data.success) {
        setSubmitted(true);
        setFormState({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => {
          setSubmitted(false);
        }, 5000);
      } else {
        setErrorMsg(data.message || "Failed to submit form. Please try again later.");
      }
    } catch (err) {
      setErrorMsg("An error occurred while sending your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Col: Contact Information */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Get in Touch</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 tracking-tight">
              Let's Build Something Exceptional
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Seeking full-stack web and Flutter mobile development opportunities, software engineering internships, or technical collaborations.
            </p>
          </div>

          {/* Quick Contact Cards */}
          <div className="space-y-3 pt-2">
            {/* Email Card */}
            <div className="p-4 rounded-2xl glass-card flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-cyan-500/30 text-cyan-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs text-slate-400 font-medium">Direct Email</p>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-semibold text-slate-100 hover:text-cyan-300 transition-colors truncate block"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-cyan-400 transition-colors shrink-0"
                aria-label="Copy email to clipboard"
              >
                {copiedField === 'email' ? <Check className="w-4 h-4 text-cyan-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="p-4 rounded-2xl glass-card flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-cyan-500/30 text-cyan-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs text-slate-400 font-medium">Direct Phone</p>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="text-sm font-semibold text-slate-100 hover:text-cyan-300 transition-colors truncate block font-mono"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-cyan-400 transition-colors shrink-0"
                aria-label="Copy phone to clipboard"
              >
                {copiedField === 'phone' ? <Check className="w-4 h-4 text-cyan-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* WhatsApp Card */}
            <div className="p-4 rounded-2xl glass-card flex items-center justify-between gap-3 border border-emerald-500/30 hover:border-emerald-500/50 transition-all shadow-[0_0_15px_rgba(16,185,129,0.08)]">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-emerald-500/40 text-emerald-400 shrink-0 shadow-[0_0_12px_rgba(16,185,129,0.2)]">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs text-slate-400 font-medium">WhatsApp Chat</p>
                  <a
                    href={PERSONAL_INFO.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-emerald-300 hover:text-emerald-400 transition-colors truncate block font-sans"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
              <a
                href={PERSONAL_INFO.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold hover:text-emerald-200 transition-all shrink-0 flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.25)]"
              >
                <span>Chat Now</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex-1 p-3.5 rounded-xl glass-card glass-card-hover flex items-center justify-between text-xs font-semibold text-slate-200 hover:text-cyan-300"
            >
              <span>LinkedIn Profile</span>
              <ExternalLink className="w-4 h-4 text-cyan-400" />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 p-3.5 rounded-xl glass-card glass-card-hover flex items-center justify-between text-xs font-semibold text-slate-200 hover:text-cyan-300"
            >
              <span>GitHub Repository</span>
              <ExternalLink className="w-4 h-4 text-cyan-400" />
            </a>
          </div>
        </div>

        {/* Right Col: Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-8 sm:p-10 rounded-3xl glass-card relative">
            <h3 className="text-xl font-bold text-slate-100 mb-6 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-cyan-400" />
              Send a Direct Message
            </h3>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-cyan-950/80 border border-cyan-500/50 text-center space-y-3 animate-fadeIn">
                <Check className="w-12 h-12 text-cyan-400 mx-auto" />
                <h4 className="text-lg font-bold text-slate-100">Message Received!</h4>
                <p className="text-xs text-slate-300">
                  Thank you for reaching out. Abdullah will review your message and reply back shortly to your email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-100 text-xs sm:text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-100 text-xs sm:text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Role Description / Subject</label>
                  <input
                    type="text"
                    name="role_description"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    placeholder="Full-Stack Developer Role / Project Consultation"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-100 text-xs sm:text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Hello Abdullah, I came across your portfolio and would like to discuss..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-100 text-xs sm:text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 resize-none"
                  />
                </div>

                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-950/80 border border-red-500/50 text-red-300 text-xs text-center font-medium animate-fadeIn">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl font-bold text-sm bg-cyan-400 hover:bg-cyan-300 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed text-slate-950 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.45)] disabled:shadow-none mt-2 cursor-pointer"
                >
                  <span>{isSubmitting ? 'Transmitting Message...' : 'Transmit Message'}</span>
                  <Send className={`w-4 h-4 ${isSubmitting ? 'animate-pulse' : ''}`} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
