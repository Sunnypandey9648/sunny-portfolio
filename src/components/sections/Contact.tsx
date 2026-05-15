import { useState, useCallback, type FC, type FormEvent, type ChangeEvent } from 'react';
import { personalInfo } from '@/data/portfolioData';
import { validateContactForm, copyToClipboard } from '@/utils/helpers';
import { contactService } from '@/services/contact.service';
import { useInView } from '@/hooks/useInView';
import toast, { Toaster } from 'react-hot-toast';
import type { ContactFormData, ContactFormErrors, ContactStatus, InfoCard } from '@/types';
import './Contact.css';

const INFO_CARDS: InfoCard[] = [
  { icon: '✉️', label: 'Email', value: 'sunnypandey2017@gmail.com', copyable: true },
  { icon: '📱', label: 'Phone', value: '+91-9648842336', copyable: true },
  { icon: '📍', label: 'Location', value: 'Noida, India', copyable: false },
];

const INITIAL_FORM: ContactFormData = { name: '', email: '', subject: '', message: '' };

const Contact: FC = () => {
  const [ref, inView] = useInView();
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactStatus>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
      if (errors[name as keyof ContactFormErrors]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    },
    [errors]
  );

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();
      const errs = validateContactForm(form);
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        return;
      }
      setStatus('sending');
      const result = await contactService.sendMessage(form);
      if (result.success) {
        setStatus('success');
        setForm(INITIAL_FORM);
        toast.success('Message sent successfully! I\'ll get back to you within 24 hours.', {
          duration: 4000,
          style: { background: '#0a1022', color: '#eef2ff', border: '1px solid rgba(16, 185, 129, 0.3)' },
          iconTheme: { primary: '#10b981', secondary: '#eef2ff' },
        });
        setTimeout(() => setStatus(null), 4000);
      } else {
        setStatus('error');
        toast.error('Something went wrong. Please try again or email me directly.', {
          duration: 4000,
          style: { background: '#0a1022', color: '#eef2ff', border: '1px solid rgba(239, 68, 68, 0.3)' },
          iconTheme: { primary: '#ef4444', secondary: '#eef2ff' },
        });
        setTimeout(() => setStatus(null), 4000);
      }
    },
    [form]
  );

  const handleCopy = useCallback(async (value: string, label: string): Promise<void> => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    }
  }, []);

  return (
    <section className="section contact" id="contact">
      <Toaster position="top-right" />
      <div className="container">
        <div className={`contact__header ${inView ? 'animate-in' : ''}`} ref={ref as React.RefObject<HTMLDivElement>}>
          <p className="section-tag">// get_in_touch</p>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">
            Available for full-time roles, freelance projects, and consulting. Let&apos;s build
            something great together.
          </p>
        </div>

        <div className="contact__layout">
          <div className="contact__info">
            {INFO_CARDS.map((card) => (
              <div className="contact__info-card" key={card.label}>
                <div className="contact__info-icon">{card.icon}</div>
                <div>
                  <div className="contact__info-label">{card.label}</div>
                  <div className="contact__info-value">{card.value}</div>
                </div>
                {card.copyable && (
                  <button
                    className="contact__copy"
                    onClick={() => handleCopy(card.value, card.label)}
                  >
                    {copied === card.label ? '✓ Copied' : '⧉ Copy'}
                  </button>
                )}
              </div>
            ))}

            <div className="contact__socials">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact__social"
              >
                <span className="contact__social-icon">in</span>
                <div>
                  <div className="contact__social-name">LinkedIn</div>
                  <div className="contact__social-handle">Connect professionally</div>
                </div>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="contact__social"
              >
                <span className="contact__social-icon">gh</span>
                <div>
                  <div className="contact__social-name">GitHub</div>
                  <div className="contact__social-handle">View repositories</div>
                </div>
              </a>
            </div>
          </div>

          <div className="contact__form-wrap">
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__form-row">
                <div className={`contact__field ${errors.name ? 'error' : ''}`}>
                  <label htmlFor="contact-name">Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    autoComplete="name"
                  />
                  {errors.name && <span className="contact__error">{errors.name}</span>}
                </div>
                <div className={`contact__field ${errors.email ? 'error' : ''}`}>
                  <label htmlFor="contact-email">Email *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    autoComplete="email"
                  />
                  {errors.email && <span className="contact__error">{errors.email}</span>}
                </div>
              </div>

              <div className={`contact__field ${errors.subject ? 'error' : ''}`}>
                <label htmlFor="contact-subject">Subject *</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                />
                {errors.subject && <span className="contact__error">{errors.subject}</span>}
              </div>

              <div className={`contact__field ${errors.message ? 'error' : ''}`}>
                <label htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  rows={6}
                />
                {errors.message && <span className="contact__error">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className="btn btn-primary contact__submit"
                disabled={status === 'sending'}
              >
                {status === 'sending'
                  ? 'Sending...'
                  : status === 'success'
                    ? '✓ Message Sent!'
                    : 'Send Message ✉'}
              </button>

              {status === 'success' && (
                <div className="contact__success">
                  ✓ Thanks for reaching out! I&apos;ll get back to you within 24 hours.
                </div>
              )}

              {status === 'error' && (
                <div className="contact__error-msg">
                  Something went wrong. Please try again or email me directly.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
