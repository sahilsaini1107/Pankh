'use client';

import { models } from './programs';
import { useState } from 'react';
import { useInquiry } from './inquiry';
import { Choice } from './choice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowRight, Send, Mail, Phone, MapPin, Linkedin } from 'lucide-react';

// A stable function, so React only calls it when the heading appears.
const focusOnce = (heading: HTMLElement | null) => heading?.focus();

export function Contact() {
  const { interest, choose, model, setModel, message, setMessage, messageLimit, briefSkipped } = useInquiry();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    budget: '',
    timeline: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  const inquiry={ ...formData, message, interest, model };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pending) return;
    setPending(true);
    setError('');
    try {
      const result = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry),
      });
      if (result.status === 400) {
        setError('Something’s missing or mistyped. Check your name, email address and project description, then send again.');
      } else if (result.ok && (await result.json()).received) {
        setSubmitted(true);
      } else {
        setError('Your message may not have arrived. Please send it by email instead.');
      }
    } catch {
      setError('Your message may not have gone through. Check your connection and try again, or send it by email.');
    } finally {
      setPending(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="studio-section">
      <div className="studio-shell">
        <div className="kicker">Get in touch</div>
        <h2 className="studio-title">What would you like to build or automate?</h2>
        <p className="studio-lede wide">
          Describe the task, your current tools and what a good result looks like. I’ll reply with questions or suggest a time for a free first call.
        </p>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="panel p-6 sm:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {interest&&<div className="flex items-center justify-between gap-2 rounded-lg bg-primary/10 p-3 text-sm text-primary"><span>About: {interest}</span><button type="button" onClick={()=>choose('')} className="underline">Remove</button></div>}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="inquiry-name" className="text-sm font-medium text-foreground mb-1.5 block">
                        Full name <span className="text-destructive">*</span>
                      </label>
                      <Input
                        id="inquiry-name"
                        maxLength={120}
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="h-11"
                      />
                    </div>
                    <div>
                      <label htmlFor="inquiry-email" className="text-sm font-medium text-foreground mb-1.5 block">
                        Email <span className="text-destructive">*</span>
                      </label>
                      <Input
                        id="inquiry-email"
                        maxLength={200}
                        type="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="h-11"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-message" className="text-sm font-medium text-foreground mb-1.5 block">
                      Project description <span className="text-destructive">*</span>
                    </label>
                    <Textarea
                      id="inquiry-message"
                      placeholder="Which task takes up your time? What software do you use today?"
                      required
                      maxLength={messageLimit}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-describedby="inquiry-limit"
                      className="min-h-36 max-h-96"
                    />
                    <p id="inquiry-limit" className="mt-1.5 text-xs text-muted-foreground">
                      Up to {messageLimit.toLocaleString('en-US')} characters
                    </p>
                    <p role="status" className="text-sm text-foreground">
                      {briefSkipped && 'Your message is nearly full, so we didn’t add the suggested brief.'}
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="inquiry-company" className="text-sm font-medium text-foreground mb-1.5 block">
                        Company (optional)
                      </label>
                      <Input
                        id="inquiry-company"
                        maxLength={150}
                        placeholder="Leave blank for personal projects"
                        value={formData.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        className="h-11"
                      />
                    </div>
                    <div>
                      <label htmlFor="inquiry-phone" className="text-sm font-medium text-foreground mb-1.5 block"> Phone (optional) </label>
                      <Input
                        id="inquiry-phone"
                        maxLength={50}
                        type="tel"
                        autoComplete="tel"
                        placeholder="With country code"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className="h-11"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="inquiry-budget" className="text-sm font-medium text-foreground mb-1.5 block">
                        Estimated budget (optional)
                      </label>
                      <Select value={formData.budget} onValueChange={(v) => handleChange('budget', v)}>
                        <SelectTrigger id="inquiry-budget" className="h-11! w-full">
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="discuss">Need an estimate</SelectItem>
                          <SelectItem value="under-1k">Under $1K</SelectItem>
                          <SelectItem value="1k-5k">$1K - $5K</SelectItem>
                          <SelectItem value="5k-10k">$5K - $10K</SelectItem>
                          <SelectItem value="10k-25k">$10K - $25K</SelectItem>
                          <SelectItem value="25k-50k">$25K - $50K</SelectItem>
                          <SelectItem value="50k-100k">$50K - $100K</SelectItem>
                          <SelectItem value="100k-250k">$100K - $250K</SelectItem>
                          <SelectItem value="250k+">$250K+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label htmlFor="inquiry-timeline" className="text-sm font-medium text-foreground mb-1.5 block"> Timeline (optional) </label>
                      <Select value={formData.timeline} onValueChange={(v) => handleChange('timeline', v)}>
                        <SelectTrigger id="inquiry-timeline" className="h-11! w-full">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="asap">As soon as possible</SelectItem>
                          <SelectItem value="1-3months">1 to 3 months</SelectItem>
                          <SelectItem value="3-6months">3 to 6 months</SelectItem>
                          <SelectItem value="6+months">More than 6 months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-model" className="text-sm font-medium text-foreground mb-1.5 block">
                      How would you like to work?
                    </label>
                    <Choice
                      id="inquiry-model"
                      value={model}
                      onChange={setModel}
                      options={[
                        { value: '', label: 'Help me decide' },
                        ...models.map((m) => ({ value: m.tag, label: m.title })),
                      ]}
                      className="h-11! w-full"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm text-destructive">
                      {error}{' '}
                      <a className="underline" href={'mailto:pankh.space@gmail.com?subject=Pankh%20inquiry&body=' + encodeURIComponent(Object.entries(inquiry).filter(([,v]) => v).map(([k,v]) => k + ': ' + v).join('\n'))}>Open email draft</a>
                    </p>
                  )}
                  <Button
                    disabled={pending}
                    type="submit"
                    size="lg"
                    className="h-12 w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium group"
                  >
                    {pending ? 'Sending…' : 'Send message'}
                    <Send size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 ref={focusOnce} tabIndex={-1} className="text-xl font-semibold text-foreground">Message received</h3>
                  <p className="mt-2 text-muted-foreground">
                    Thanks. I’ll read it and reply to the email address you gave.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6"
                    onClick={() => {
                      setSubmitted(false); choose(''); setModel('');
                      setFormData({ name: '', email: '', company: '', phone: '', budget: '', timeline: '' });
                      setMessage('');
                    }}
                  >
                    Send another message
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {/* Quick Contact */}
              <div className="panel p-6">
                <h3 className="text-base font-semibold text-foreground mb-4">Contact Sahil</h3>
                <div className="space-y-4">
                  <a href="mailto:pankh.space@gmail.com" className="flex items-center gap-2 px-2 py-3 sm:gap-3 sm:px-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Mail size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="break-all text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                        pankh.space@gmail.com
                      </p>
                    </div>
                  </a>
                  <a href="tel:+918949676260" className="flex items-center gap-2 px-2 py-3 sm:gap-3 sm:px-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Phone size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Phone</p>
                      <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                        +91 8949676260
                      </p>
                    </div>
                  </a>
                  <div className="flex items-center gap-2 px-2 py-3 sm:gap-3 sm:px-3 rounded-xl bg-secondary/50">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <MapPin size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Based in</p>
                      <p className="text-sm font-medium text-foreground">India</p>
                    </div>
                  </div>
                  {process.env.NEXT_PUBLIC_LINKEDIN_URL && (
                  <a href={process.env.NEXT_PUBLIC_LINKEDIN_URL} className="flex items-center gap-2 px-2 py-3 sm:gap-3 sm:px-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Linkedin size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">LinkedIn</p>
                      <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                        Pankh on LinkedIn
                      </p>
                    </div>
                  </a>
                  )}
                </div>
              </div>

              {/* What happens next */}
              <div className="panel p-6">
                <h3 className="text-base font-semibold text-foreground mb-4">What happens next</h3>
                <div className="space-y-3">
                  {[
                    { step: '1', text: 'I read your message and reply with any questions' },
                    { step: '2', text: 'We talk it through on a free first call' },
                    { step: '3', text: 'You get a written scope, price and dates, or a short paid review if key details are unclear' },
                    { step: '4', text: 'Work starts once you agree in writing' },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                        {item.step}
                      </div>
                      <p className="text-sm text-muted-foreground">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
