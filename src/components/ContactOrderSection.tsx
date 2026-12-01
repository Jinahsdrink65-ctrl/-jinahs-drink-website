import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MessageCircle,
  Phone,
  Instagram,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  DRINKS,
  buildGeneralOrderMessage,
  buildWhatsAppUrl,
  formatNaira,
} from '../config/brandConfig';

interface FormState {
  fullName: string;
  phone: string;
  preferredDrink: string;
  bottleSize: string;
  quantity: string;
  additionalMessage: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  quantity?: string;
}

export const ContactOrderSection: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    preferredDrink: DRINKS[0].name,
    bottleSize: '50cl Bottle',
    quantity: '2',
    additionalMessage: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const matchedDrink = DRINKS.find((d) => d.name === form.preferredDrink);
  const matchedOption = matchedDrink?.sizeOptions.find((s) => s.label === form.bottleSize);
  const qtyCount = Math.max(0, Number(form.quantity) || 0);
  const estimatedTotal =
    matchedOption && qtyCount > 0 ? matchedOption.priceNaira * qtyCount : null;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[^\d+]/g, '');
    if (!cleanPhone || cleanPhone.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    const qtyNum = Number(form.quantity);
    if (!form.quantity || Number.isNaN(qtyNum) || qtyNum < 1) {
      nextErrors.quantity = 'Please enter a quantity of 1 or more.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const messageLines = [
      "Hello Jinah's Drink! I would like to place an order enquiry:",
      `• Name: ${form.fullName.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      `• Drink: ${form.preferredDrink}`,
      `• Bottle Size: ${form.bottleSize}`,
      `• Quantity: ${form.quantity}`,
      estimatedTotal ? `• Estimated Total: ${formatNaira(estimatedTotal)}` : null,
      form.additionalMessage.trim()
        ? `• Message: ${form.additionalMessage.trim()}`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsAppUrl(messageLines);
    setSubmittedText(messageLines);
    setSubmittedUrl(waUrl);

    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if restricted
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-neutral-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Ordering & Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#C8102E] mb-2">
              Contact &amp; Ordering
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-neutral-950 tracking-tight leading-[1.1] text-balance">
              Let&apos;s Get Your Drinks to You!
            </h2>
            <p className="mt-4 text-base text-neutral-600 leading-relaxed">
              Have a quick question, want a mixed pack, or ordering for an event? Reach out
              directly on WhatsApp or complete the order enquiry form.
            </p>

            {/* Primary Direct WhatsApp Button */}
            <div className="mt-7">
              <motion.a
                href={buildWhatsAppUrl(buildGeneralOrderMessage())}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-base shadow-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Order Directly on WhatsApp</span>
              </motion.a>
            </div>

            {/* Official Contact Info */}
            <div className="mt-10 pt-8 border-t border-neutral-200 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-neutral-500">Phone / WhatsApp</p>
                  <a
                    href={`tel:${BRAND_CONFIG.displayPhone}`}
                    className="text-sm font-semibold text-neutral-900 hover:text-[#C8102E] transition-colors tabular-nums"
                  >
                    {BRAND_CONFIG.displayPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center shrink-0">
                  <Instagram className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-neutral-500">Instagram</p>
                  <a
                    href={BRAND_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-neutral-900 hover:text-[#C8102E] transition-colors"
                  >
                    {BRAND_CONFIG.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-neutral-500">Location &amp; Delivery</p>
                  <p className="text-sm font-semibold text-neutral-900">
                    {BRAND_CONFIG.locationPlaceholder}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated WhatsApp Order Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 bg-white rounded-2xl border border-neutral-200 p-6 sm:p-10 shadow-sm"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
              <h3 className="font-display font-bold text-2xl text-neutral-950">
                Quick Order Enquiry
              </h3>
              {estimatedTotal !== null && (
                <p className="text-sm font-semibold text-[#C8102E] tabular-nums">
                  Estimated Total: {formatNaira(estimatedTotal)}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-neutral-800 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Enter your name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 transition-colors ${
                      errors.fullName
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-neutral-200 focus:border-[#C8102E] focus:ring-red-100'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-neutral-800 mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm({ ...form, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    placeholder="e.g. 08144393854"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 transition-colors ${
                      errors.phone
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-neutral-200 focus:border-[#C8102E] focus:ring-red-100'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="preferredDrink"
                    className="block text-sm font-medium text-neutral-800 mb-1.5"
                  >
                    Preferred Drink
                  </label>
                  <select
                    id="preferredDrink"
                    value={form.preferredDrink}
                    onChange={(e) => setForm({ ...form, preferredDrink: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-2 focus:ring-red-100"
                  >
                    <option value="Zobo Drink">Zobo Drink</option>
                    <option value="Fresh Pineapple Juice">Fresh Pineapple Juice</option>
                    <option value="Fresh Watermelon Juice">Fresh Watermelon Juice</option>
                    <option value="Mixed Variety Pack">Mixed Variety Pack</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="bottleSize"
                    className="block text-sm font-medium text-neutral-800 mb-1.5"
                  >
                    Bottle Size
                  </label>
                  <select
                    id="bottleSize"
                    value={form.bottleSize}
                    onChange={(e) => setForm({ ...form, bottleSize: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 focus:outline-none focus:border-[#C8102E] focus:ring-2 focus:ring-red-100"
                  >
                    <option value="35cl Bottle">35cl Bottle</option>
                    <option value="50cl Bottle">50cl Bottle</option>
                    <option value="Bulk / Event Pack">Bulk / Event Pack</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quantity"
                    className="block text-sm font-medium text-neutral-800 mb-1.5"
                  >
                    Quantity
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    min={1}
                    max={500}
                    value={form.quantity}
                    onChange={(e) => {
                      setForm({ ...form, quantity: e.target.value });
                      if (errors.quantity) setErrors({ ...errors, quantity: undefined });
                    }}
                    aria-invalid={Boolean(errors.quantity)}
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-neutral-900 tabular-nums focus:outline-none focus:ring-2 transition-colors ${
                      errors.quantity
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-neutral-200 focus:border-[#C8102E] focus:ring-red-100'
                    }`}
                  />
                  {errors.quantity && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.quantity}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="additionalMessage"
                  className="block text-sm font-medium text-neutral-800 mb-1.5"
                >
                  Additional Message
                </label>
                <textarea
                  id="additionalMessage"
                  rows={3}
                  value={form.additionalMessage}
                  onChange={(e) => setForm({ ...form, additionalMessage: e.target.value })}
                  placeholder="Delivery address, preferred delivery time, or any special request..."
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#C8102E] focus:ring-2 focus:ring-red-100 resize-y"
                />
              </div>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.99 }}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#C8102E] hover:bg-[#A60D26] text-white font-semibold text-base shadow-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8102E]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Send Order Enquiry</span>
              </motion.button>
            </form>

            {submittedUrl && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-neutral-900">
                      Your WhatsApp order enquiry is ready!
                    </p>
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-xs text-neutral-700 bg-white rounded-lg p-3 border border-emerald-100">
                      {submittedText}
                    </pre>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Open WhatsApp Chat</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white hover:bg-neutral-50 border border-neutral-200 text-neutral-800 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
