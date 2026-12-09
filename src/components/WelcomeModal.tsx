import { X, ArrowRight, CheckCircle2, Clock, ListChecks, Users, Sparkles } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartRegister: () => void;
  onMarkApplied: () => void;
  liveRegisteredCount: number | null;
  completedCount: number;
  totalSteps: number;
  isRegistered: boolean;
}

export function WelcomeModal({
  isOpen,
  onClose,
  onStartRegister,
  onMarkApplied,
  liveRegisteredCount,
  completedCount,
  totalSteps,
  isRegistered,
}: WelcomeModalProps) {
  if (!isOpen) return null;

  const count = liveRegisteredCount ?? 0;
  const slotsLeft = Math.max(0, EVENT_DATA.maxSlots - count);
  const slotPct = Math.min(100, Math.round((count / EVENT_DATA.maxSlots) * 100));
  const stepPct = Math.round((completedCount / totalSteps) * 100);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="welcome-modal-title">
      <div className="glass-card modal-card">
        <button
          type="button"
          className="btn-icon"
          onClick={onClose}
          aria-label="Close modal"
          style={{ position: 'absolute', top: 18, right: 18, width: 34, height: 34 }}
        >
          <X size={16} />
        </button>

        <div className="hero-badges" style={{ marginBottom: 14, paddingRight: 36 }}>
          <span className="badge badge-google">
            <Sparkles size={13} />
            GOOGLE GSA EVENT
          </span>
          <span className="badge badge-date">{EVENT_DATA.dateShort}</span>
        </div>

        <h2 id="welcome-modal-title" style={{ fontSize: '1.6rem', lineHeight: 1.2, marginBottom: 10 }}>
          {EVENT_DATA.title}
        </h2>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', margin: '0 0 18px' }}>
          Join Google Student Ambassador <strong>{EVENT_DATA.ambassador.name}</strong> (GID{' '}
          <strong>{EVENT_DATA.ambassador.gid}</strong>) for an interactive Year-End Fun Night!
          Complete your registration &amp; Pre-Survey before the session, join the WhatsApp
          Community, and submit Feedback after the event.
        </p>

        <div
          style={{
            padding: '14px 16px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--surface-input)',
            border: '1px solid var(--border-subtle)',
            marginBottom: 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.84rem',
                fontWeight: 600,
                marginBottom: 8,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Users size={15} color="var(--google-blue)" />
                {liveRegisteredCount === null
                  ? 'Checking live slots...'
                  : `${count} / ${EVENT_DATA.maxSlots} Registered`}
              </span>
              <span style={{ color: 'var(--google-yellow)' }}>
                {liveRegisteredCount === null ? `${EVENT_DATA.maxSlots} Max` : `${slotsLeft} Slots Left`}
              </span>
            </div>
            <div className="progress-track" style={{ marginBottom: 0 }}>
              <div className="progress-fill" style={{ width: `${slotPct}%` }} />
            </div>
          </div>

          {isRegistered && (
            <div style={{ paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  marginBottom: 8,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <ListChecks size={15} color="var(--google-green)" />
                  Your Participation Progress
                </span>
                <span style={{ color: 'var(--google-green)' }}>
                  {completedCount} / {totalSteps} Steps Done
                </span>
              </div>
              <div className="progress-track" style={{ marginBottom: 0 }}>
                <div className="progress-fill" style={{ width: `${stepPct}%` }} />
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%', padding: '13px 18px' }}
            onClick={onStartRegister}
          >
            <span>{isRegistered ? 'View My Pass & Checklist' : 'Reserve My Slot & Start'}</span>
            <ArrowRight size={16} />
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              <Clock size={15} />
              <span>Remind Later</span>
            </button>
            <button type="button" className="btn btn-secondary" onClick={onMarkApplied}>
              <CheckCircle2 size={15} color="var(--google-green)" />
              <span>I&apos;ve Applied</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
