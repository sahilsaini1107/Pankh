'use client';

import { models } from './programs';
import { useState } from 'react';
import { AnimatedSection } from './animated-section';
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

export function Contact({interest,choose,model,setModel}:{interest:string;choose:(value:string)=>void;model:string;setModel:(value:string)=>void}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    budget: '',
    timeline: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  const inquiry={...formData,interest,model};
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
        setError('Check your name, email and project description.');
      } else if (result.ok && (await result.json()).received) {
        setSubmitted(true);
      } else {
        setError('We couldn’t confirm delivery. You can send your details by email.');
      }
    } catch {
      setError('We couldn’t reach the inbox. Please try again or email us.');
    } finally {
      setPending(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            Get In Touch
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            What would you like to build or automate?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Describe the task, your current tools and what a good result looks like. I’ll reply with questions or suggest a time for a free discovery call.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Form */}
          <AnimatedSection className="lg:col-span-3" delay={0.1}>
            <div className="rounded-2xl bg-card border border-border p-6 sm:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {interest&&<div className="flex items-center justify-between gap-2 rounded-lg bg-primary/10 p-3 text-sm text-primary"><span>{interest}</span><button type="button" onClick={()=>choose('')} className="underline">Remove</button></div>}
                  <label className="block text-sm font-medium">How would you like to work?
                   <select value={model} onChange={e=>setModel(e.target.value)} className="mt-2 block h-11 w-full rounded-lg border px-3">
                   <option value="">Help me decide</option>
                   {models.map(m=><option key={m.tag} value={m.tag}>{m.title}</option>)}
                   </select>
                  </label>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="inquiry-name" className="text-sm font-medium text-foreground mb-1.5 block">
                        Full Name <span className="text-destructive">*</span>
                      </label>
                      <Input
                        id="inquiry-name"
                        placeholder="John Doe"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="h-11"
                      />
                    </div>
                    <div>
                      <label htmlFor="inquiry-company" className="text-sm font-medium text-foreground mb-1.5 block">
                        Company (optional)
                      </label>
                      <Input
                        id="inquiry-company"
                        placeholder="Leave blank for personal projects"
                        value={formData.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        className="h-11"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="inquiry-email" className="text-sm font-medium text-foreground mb-1.5 block">
                        Email <span className="text-destructive">*</span>
                      </label>
                      <Input
                        id="inquiry-email"
                        type="email"
                        placeholder="john@company.com"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="h-11"
                      />
                    </div>
                    <div>
                      <label htmlFor="inquiry-phone" className="text-sm font-medium text-foreground mb-1.5 block">
                        Phone
                      </label>
                      <Input
                        id="inquiry-phone"
                        type="tel"
                        placeholder="+91 8949676260"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className="h-11"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="inquiry-budget" className="text-sm font-medium text-foreground mb-1.5 block">
                        Estimated Budget
                      </label>
                      <Select value={formData.budget} onValueChange={(v) => handleChange('budget', v)}>
                        <SelectTrigger id="inquiry-budget" className="h-11">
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
                      <label htmlFor="inquiry-timeline" className="text-sm font-medium text-foreground mb-1.5 block">
                        Timeline
                      </label>
                      <Select value={formData.timeline} onValueChange={(v) => handleChange('timeline', v)}>
                        <SelectTrigger id="inquiry-timeline" className="h-11">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="asap">ASAP</SelectItem>
                          <SelectItem value="1-3months">1 - 3 Months</SelectItem>
                          <SelectItem value="3-6months">3 - 6 Months</SelectItem>
                          <SelectItem value="6+months">6+ Months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-message" className="text-sm font-medium text-foreground mb-1.5 block">
                      Project Description <span className="text-destructive">*</span>
                    </label>
                    <Textarea
                        id="inquiry-message"
                      placeholder="Which task takes up your time? What software do you use today?"
                      required
                      maxLength={3500}
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      className="resize-none"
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
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium group"
                  >
                    {pending ? 'Sending…' : 'Send Message'}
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
                  <h3 className="text-xl font-semibold text-foreground">Request received</h3>
                  <p className="mt-2 text-muted-foreground">
                    Thank you for reaching out. I’ll follow up by email.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6"
                    onClick={() => {
                      setSubmitted(false); choose(''); setModel('');
                      setFormData({ name: '', email: '', company: '', phone: '', budget: '', timeline: '', message: '' });
                    }}
                  >
                    Send Another Message
                  </Button>
                </div>
              )}
            </div>
          </AnimatedSection>

          {/* Contact Info */}
          <AnimatedSection className="lg:col-span-2" delay={0.2} direction="right">
            <div className="space-y-6">
              {/* Quick Contact */}
              <div className="rounded-2xl bg-card border border-border p-6">
                <h3 className="text-base font-semibold text-foreground mb-4">Quick Contact</h3>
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
                  <a href="tel:+918949676260" className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group">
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
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <MapPin size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Office</p>
                      <p className="text-sm font-medium text-foreground">India</p>
                    </div>
                  </div>
                  {process.env.NEXT_PUBLIC_LINKEDIN_URL && (
                  <a href={process.env.NEXT_PUBLIC_LINKEDIN_URL} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group">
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
              <div className="rounded-2xl bg-card border border-border p-6">
                <h3 className="text-base font-semibold text-foreground mb-4">What Happens Next?</h3>
                <div className="space-y-3">
                  {[
                    { step: '1', text: 'I review your brief and preferred way of working' },
                    { step: '2', text: 'Schedule a free discovery call' },
                    { step: '3', text: 'Receive a tailored proposal & timeline' },
                    { step: '4', text: 'Agree on scope, ownership and milestones' },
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
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
