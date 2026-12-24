'use client';
import { useEffect, useRef } from 'react';
import {
  Headphones,
  PackageCheck,
  ArrowUpRight,
  Check,
  CalendarDays,
  MousePointer2,
  ChartNoAxesCombined,
  TrendingUp,
  ReceiptText,
  Mail,
  Send,
  Users,
  ChevronRight,
  Globe,
  CheckCheck
} from 'lucide-react';

import './project-preview.css';

function Support() {
  return (
    <div className="pv-window">
      <div className="pv-top">
        <Headphones />
        SupportPilot <span>Customer chat</span>
      </div>
      <div className="pv-chat">
        <div className="pv-in">Where’s my order #4812?</div>
        <div className="pv-event pv-enter">
          <PackageCheck />
          Order found in Shopify <Check />
        </div>
        <div className="pv-response pv-enter">
          It’s out for delivery today.
          <br />
          Your tracking link is ready.
        </div>
      </div>
    </div>
  );
}
function Leads() {
  return (
    <div className="pv-window">
      <div className="pv-top">
        <Users />
        LeadForge <span>Lead pipeline</span>
      </div>
      <div className="pv-lead">
        <b>AM</b>
        <div>
          Alex Morgan<div>Northline Studio</div>
        </div>
        <strong className="pv-enter">92 / 100</strong>
      </div>
      <div className="pv-meter">
        <i />
      </div>
      <div className="pv-stages">
        {['Enriched', 'Qualified', 'CRM synced'].map((label, i) => (
          <div
            key={label}
            className="pv-enter"
            style={{ animationDelay: i * 0.64 + 0.6 + 's' }}
          >
            <Check />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
function Booking() {
  return (
    <div className="pv-window">
      <div className="pv-top">
        <CalendarDays />
        MedBook <span>Book a visit</span>
      </div>
      <div className="pv-days">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
          <div key={day}>
            {day}
            <b>{12 + i}</b>
          </div>
        ))}
      </div>
      <div className="pv-slots">
        {['09:00', '10:30', '14:00'].map((t) => (
          <span key={t}>{t}</span>
        ))}
        <MousePointer2 />
      </div>
      <div className="pv-confirm pv-enter">
        <CheckCheck />
        Confirmed for Thursday at 10:30
      </div>
    </div>
  );
}
function Shop() {
  return (
    <div className="pv-window">
      <div className="pv-top">
        <ChartNoAxesCombined />
        ShopFlow <span>Last 14 days</span>
      </div>
      <div className="pv-total">
        Net sales
        <div>
          $24,680{' '}
          <span className="pv-enter">
            <TrendingUp />
            18.4%
          </span>
        </div>
      </div>
      <div className="pv-bars">
        {[25, 34, 49, 39, 60, 47, 52, 73, 62, 84, 72, 78, 92, 99].map(
          (h, i) => (
            <i
              key={i}
              style={{ height: h + '%', animationDelay: i * 0.09 + 's' }}
            />
          )
        )}
      </div>
    </div>
  );
}
function Studio() {
  return (
    <div className="pv-window pv-studio">
      <div className="pv-top">
        <Globe />
        nexastudio.design<span>●　●　●</span>
      </div>
      <div className="pv-poster">
        <div>
          Nexa
          <br />
          Studio<span>.</span>
        </div>
        <b>
          Selected work <ArrowUpRight />
        </b>
        <div className="pv-sculpture">
          {Array.from({ length: 16 }, (_, i) => (
            <i
              key={i}
              style={{ transform: 'rotate(' + i * 11 + 'deg) translateX(16%)' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
function Invoice() {
  return (
    <div className="pv-window">
      <div className="pv-top">
        <ReceiptText />
        InvoiceChaser <span>Accounts</span>
      </div>
      <div className="pv-bill">
        <div>
          Invoice #2084<b>$1,250.00</b>
        </div>
        <span>Paid</span>
      </div>
      <div className="pv-reminder pv-enter">
        <Mail />
        Payment reminder <ChevronRight />
        <Send />
        Sent
      </div>
      <div className="pv-paid pv-enter">
        <Check />
        Payment received · Follow-ups stopped
      </div>
    </div>
  );
}
const demos = {
  'supportpilot-ai': Support,
  'leadforge-automation': Leads,
  'medbook-ai': Booking,
  'shopflow-dashboard': Shop,
  'nexastudio-website': Studio,
  invoicechaser: Invoice
};
export function ProjectPreview({slug}: {slug: keyof typeof demos}) {
  const ref = useRef<HTMLDivElement>(null);
  const Demo = demos[slug];
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('pv-running');
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    const target = el.closest('article') || el;
    const replay = () => {
      for (const animation of el.getAnimations({ subtree: true }))
        if (
          animation.playState === 'finished' &&
          animation instanceof CSSAnimation
        )
          animation.play();
    };
    target.addEventListener('pointerenter', replay);
    target.addEventListener('focus', replay);
    return () => {
      observer.disconnect();
      target.removeEventListener('pointerenter', replay);
      target.removeEventListener('focus', replay);
    };
  }, [slug]);

  return (
    <div className={'pv pv-' + slug} aria-hidden ref={ref}>
      <Demo />
    </div>
  );
}
