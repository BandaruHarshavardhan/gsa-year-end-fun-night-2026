import { useEffect, useState } from 'react';
import { BookOpen, CalendarPlus, ExternalLink, MessageCircle, Sparkles, UserCheck, ClipboardCheck } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

interface HeroSectionProps {
  onStepLinkClick: (stepId: 'preSurvey' | 'feedback' | 'whatsapp') => void;
  onAddToCalendar: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(EVENT_DATA.isoStart).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isLive: false,
  };
}

export function HeroSection({ onStepLinkClick, onAddToCalendar }: HeroSectionProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="glass-card hero-card">
          <div className="hero-badges">
            <span className="badge badge-google">
              <Sparkles size={14} />
              {EVENT_DATA.badge}
            </span>
            <span className="badge badge-date">{EVENT_DATA.dateDisplay}</span>
            <span className="badge badge-gid">
              <UserCheck size={14} />
              Host: {EVENT_DATA.ambassador.name} · GID {EVENT_DATA.ambassador.gid}
            </span>
          </div>

          <h1 className="hero-title">{EVENT_DATA.title}</h1>
          <p className="hero-subtitle">
            Wrap up 2026 with the Google Student Ambassador community! Complete your quick slot
            registration, fill out the Pre-Survey &amp; Participants Feedback using the Ambassador
            details below, and hop into our WhatsApp Community for live updates.
          </p>

          {timeLeft.isLive ? (
            <div className="badge badge-google" style={{ marginBottom: 24, padding: '10px 16px' }}>
              🎉 Event is Live / Started! Check WhatsApp Community for the session link.
            </div>
          ) : (
            <div className="countdown-grid" aria-label="Countdown to event">
              <div className="countdown-box">
                <div className="countdown-num">{String(timeLeft.days).padStart(2, '0')}</div>
                <div className="countdown-label">Days</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-num">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="countdown-label">Hours</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-num">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="countdown-label">Mins</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-num">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="countdown-label">Secs</div>
              </div>
            </div>
          )}

          <div className="hero-actions">
            <a
              href={EVENT_DATA.links.preSurvey}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              onClick={() => onStepLinkClick('preSurvey')}
            >
              <ClipboardCheck size={16} />
              <span>Pre-Survey Form</span>
              <ExternalLink size={14} />
            </a>

            <a
              href={EVENT_DATA.links.feedback}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              title="Submit after the event ends"
              onClick={() => onStepLinkClick('feedback')}
            >
              <span>Feedback (After Event)</span>
              <ExternalLink size={14} />
            </a>

            <a
              href={EVENT_DATA.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              onClick={() => onStepLinkClick('whatsapp')}
            >
              <MessageCircle size={16} />
              <span>Join WhatsApp Community</span>
              <ExternalLink size={14} />
            </a>

            <a href="#guide" className="btn btn-secondary">
              <BookOpen size={16} color="var(--google-blue)" />
              <span>Participant Guide</span>
            </a>

            <button type="button" className="btn btn-secondary" onClick={onAddToCalendar}>
              <CalendarPlus size={16} />
              <span>Add to Calendar</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
