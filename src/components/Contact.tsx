import { useState } from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';

const CONTACT_EMAIL = 'mahmoudnabil11112@gmail.com';
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio message from ${formData.name}`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      if (!response.ok) throw new Error('Request failed');

      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timer);
    }
  };

  const mailtoFallback = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    'Message from your portfolio'
  )}&body=${encodeURIComponent(`${formData.message}\n\n${formData.name} - ${formData.email}`)}`;

  return (
    <section id="contact" className="py-20 px-6 bg-bg-primary">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-text-primary text-center">
          Let's Build Something Together
        </h2>
        <p className="text-center text-text-secondary mb-12 max-w-2xl mx-auto">
          Have a project, opportunity, or idea? I'd love to hear from you. Get in touch and let's create something amazing.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-text-primary font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-2 bg-bg-card border border-border-color text-text-primary placeholder-text-muted rounded-lg focus:outline-none focus:border-text-primary transition"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-text-primary font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 bg-bg-card border border-border-color text-text-primary placeholder-text-muted rounded-lg focus:outline-none focus:border-text-primary transition"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-text-primary font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="w-full px-4 py-2 bg-bg-card border border-border-color text-text-primary placeholder-text-muted rounded-lg focus:outline-none focus:border-text-primary transition resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full px-6 py-3 bg-text-primary text-bg-primary rounded-lg font-semibold hover:bg-text-secondary transition disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Message Sent! ✓' : 'Send Message'}
              </button>

              {status === 'sent' && (
                <p className="text-center text-green-400 text-sm">
                  Thank you for reaching out! I'll get back to you soon.
                </p>
              )}

              {status === 'error' && (
                <p className="text-center text-sm text-text-secondary">
                  The form could not send right now.{' '}
                  <a href={mailtoFallback} className="text-text-primary underline">
                    Email me directly instead
                  </a>
                  .
                </p>
              )}
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Email */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Mail className="w-6 h-6 text-text-primary" />
              </div>
              <div>
                <h3 className="text-text-primary font-semibold mb-1">Email</h3>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-text-secondary hover:text-text-primary transition"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-text-primary font-semibold mb-4">Connect With Me</h3>
              <div className="flex gap-4">
                <a
                  href="https://github.com/mahmoud123458"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition"
                  title="GitHub"
                >
                  <Github size={20} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/mahmoud-nabil-2705b420b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition"
                  title="LinkedIn"
                >
                  <Linkedin size={20} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-bg-card border border-border-color rounded-lg p-6">
              <p className="text-text-secondary">
                <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                Usually responds within 24 hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
