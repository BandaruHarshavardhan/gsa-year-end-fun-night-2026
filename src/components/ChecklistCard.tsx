import { Check, ExternalLink, PartyPopper } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export type StepKey = 'registered' | 'preSurvey' | 'feedback' | 'whatsapp';

interface ChecklistCardProps {
  steps: Record<StepKey, boolean>;
  onToggleStep: (key: StepKey) => void;
  onActionStep: (key: Exclude<StepKey, 'registered'>) => void;
}

export function ChecklistCard({ steps, onToggleStep, onActionStep }: ChecklistCardProps) {
  const completedCount = Object.values(steps).filter(Boolean).length;
  const total = 4;
  const progressPct = Math.round((completedCount / total) * 100);

  const items: Array<{
    key: StepKey;
    title: string;
    subtitle: string;
    href?: string;
    actionLabel: string;
  }> = [
    {
      key: 'registered',
      title: '1. Reserve Your Event Slot',
      subtitle: 'Fill in your name, mobile, and Gmail above to generate your pass.',
      actionLabel: steps.registered ? 'Completed' : 'Go to Form',
    },
    {
      key: 'preSurvey',
      title: '2. Complete Pre-Survey Form (Before Event)',
      subtitle: `Enter Ambassador Name (${EVENT_DATA.ambassador.name}) & GID (${EVENT_DATA.ambassador.gid}).`,
      href: EVENT_DATA.links.preSurvey,
      actionLabel: 'Open Pre-Survey',
    },
    {
      key: 'whatsapp',
      title: '3. Join WhatsApp Community',
      subtitle: 'Get live session links, Fun Night updates, and reminders for 12 Dec, 7 PM.',
      href: EVENT_DATA.links.whatsapp,
      actionLabel: 'Join Community',
    },
    {
      key: 'feedback',
      title: '4. Submit Participants Feedback (After Event)',
      subtitle: 'Submit after the 12 Dec, 7 PM session with your same Gmail & Ambassador GID.',
      href: EVENT_DATA.links.feedback,
      actionLabel: 'Open Feedback',
    },
  ];

  return (
    <section id="checklist" className="glass-card section-card">
      <div className="section-header">
        <div>
          <div className="section-kicker">Interactive Tracker</div>
          <h2 className="section-title">Your Participation Checklist</h2>
          <p className="section-desc">
            Click any action button to open the link and auto-mark the step, or toggle manually.
          </p>
        </div>
        <span className="badge badge-google">
          {completedCount} / {total} Done
        </span>
      </div>

      <div className="progress-track" aria-label={`Checklist progress ${progressPct}%`}>
        <div className="progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <div className="checklist-items">
        {items.map((item) => {
          const isDone = steps[item.key];
          return (
            <div key={item.key} className={`checklist-item ${isDone ? 'done' : ''}`}>
              <div className="checklist-left">
                <button
                  type="button"
                  className={`check-btn ${isDone ? 'checked' : ''}`}
                  onClick={() => onToggleStep(item.key)}
                  aria-label={`Mark "${item.title}" as ${isDone ? 'incomplete' : 'complete'}`}
                >
                  {isDone && <Check size={14} strokeWidth={3} />}
                </button>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>{item.title}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                    {item.subtitle}
                  </div>
                </div>
              </div>

              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${isDone ? 'btn-secondary' : 'btn-primary'}`}
                  style={{ padding: '8px 14px', fontSize: '0.82rem' }}
                  onClick={() => onActionStep(item.key as Exclude<StepKey, 'registered'>)}
                >
                  <span>{item.actionLabel}</span>
                  <ExternalLink size={13} />
                </a>
              ) : (
                <a
                  href="#register"
                  className="btn btn-secondary"
                  style={{ padding: '8px 14px', fontSize: '0.82rem' }}
                >
                  {item.actionLabel}
                </a>
              )}
            </div>
          );
        })}
      </div>

      {completedCount === total && (
        <div
          style={{
            marginTop: 16,
            padding: '14px 16px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(52, 168, 83, 0.14)',
            border: '1px solid rgba(52, 168, 83, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontWeight: 600,
            fontSize: '0.92rem',
          }}
        >
          <PartyPopper size={20} color="var(--google-green)" />
          <span>You&apos;re all set for Google GSA – Year-End Fun Night 2026! See you on 12 Dec at 7 PM!</span>
        </div>
      )}
    </section>
  );
}
