import { useState, FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Edit3, ExternalLink, ShieldCheck, Ticket } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';
import { GoogleSignInButton, GoogleUserProfile } from './GoogleSignInButton';

export interface RegistrationInfo {
  fullName: string;
  countryCode: string;
  mobile: string;
  email: string;
  registeredAt: string;
  authProvider?: 'google' | 'manual';
  picture?: string;
}

interface RegistrationCardProps {
  registration: RegistrationInfo | null;
  onRegister: (info: RegistrationInfo) => Promise<void>;
  onResetRegistration: () => void;
  onOpenPreSurvey: () => void;
  onToast: (message: string) => void;
}

export function RegistrationCard({
  registration,
  onRegister,
  onResetRegistration,
  onOpenPreSurvey,
  onToast,
}: RegistrationCardProps) {
  const [fullName, setFullName] = useState(registration?.fullName ?? '');
  const [countryCode, setCountryCode] = useState(registration?.countryCode ?? '+91');
  const [mobile, setMobile] = useState(registration?.mobile ?? '');
  const [email, setEmail] = useState(registration?.email ?? '');
  const [googleUser, setGoogleUser] = useState<GoogleUserProfile | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleGoogleSuccess = (profile: GoogleUserProfile) => {
    setGoogleUser(profile);
    setFullName(profile.name);
    setEmail(profile.email);
    setErrors((prev) => ({ ...prev, fullName: '', email: '' }));
    onToast(`Signed in as ${profile.email}! Add your mobile number to finish.`);
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^\d{7,15}$/.test(mobile.replace(/\s+/g, ''))) {
      next.mobile = 'Enter a valid 7–15 digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email address (prefer Gmail).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      await onRegister({
        fullName: fullName.trim(),
        countryCode,
        mobile: mobile.trim(),
        email: email.trim(),
        registeredAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        authProvider: googleUser ? 'google' : 'manual',
        picture: googleUser?.picture,
      });
    } catch {
      setSubmitError('Could not save your registration. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="register" className="glass-card section-card">
      <div className="section-header">
        <div>
          <div className="section-kicker">Step 1 · Quick Slot Reservation</div>
          <h2 className="section-title">Reserve Your Fun Night Spot</h2>
          <p className="section-desc">
            Sign in with Google or enter your details manually. Use the{' '}
            <strong>exact same Full Name &amp; Email</strong> across Pre-Survey and Feedback.
          </p>
        </div>
        <span className="badge">
          <Ticket size={14} color="var(--google-blue)" />
          Free Entry
        </span>
      </div>

      {registration ? (
        <div className="digital-pass">
          <div className="pass-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700 }}>
              {registration.picture ? (
                <img
                  src={registration.picture}
                  alt={registration.fullName}
                  style={{ width: 28, height: 28, borderRadius: '50%' }}
                />
              ) : (
                <CheckCircle2 size={20} color="var(--google-green)" />
              )}
              <span>Slot Reserved — Digital Pass Ready</span>
              {registration.authProvider === 'google' && (
                <span className="badge badge-google" style={{ padding: '3px 8px', fontSize: '0.72rem' }}>
                  <ShieldCheck size={12} />
                  Google Verified
                </span>
              )}
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '6px 12px', fontSize: '0.8rem' }}
              onClick={onResetRegistration}
            >
              <Edit3 size={13} />
              <span>Edit</span>
            </button>
          </div>

          <div className="pass-meta">
            <div className="pass-meta-item">
              <span>Participant</span>
              <strong>{registration.fullName}</strong>
            </div>
            <div className="pass-meta-item">
              <span>Email</span>
              <strong>{registration.email}</strong>
            </div>
            <div className="pass-meta-item">
              <span>Mobile</span>
              <strong>
                {registration.countryCode} {registration.mobile}
              </strong>
            </div>
            <div className="pass-meta-item">
              <span>Ambassador GID</span>
              <strong>{EVENT_DATA.ambassador.gid}</strong>
            </div>
          </div>

          <a
            href={EVENT_DATA.links.preSurvey}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={onOpenPreSurvey}
          >
            <span>Continue to Pre-Survey Form</span>
            <ExternalLink size={15} />
          </a>
        </div>
      ) : (
        <div>
          <div style={{ marginBottom: 16 }}>
            {googleUser ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(66, 133, 244, 0.12)',
                  border: '1px solid rgba(66, 133, 244, 0.35)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {googleUser.picture && (
                    <img
                      src={googleUser.picture}
                      alt={googleUser.name}
                      style={{ width: 32, height: 32, borderRadius: '50%' }}
                    />
                  )}
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{googleUser.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {googleUser.email} · Verified via Google
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                  onClick={() => setGoogleUser(null)}
                >
                  Switch
                </button>
              </div>
            ) : (
              <>
                <GoogleSignInButton onSuccess={handleGoogleSuccess} onNotice={onToast} />
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    margin: '16px 0 4px',
                    color: 'var(--text-muted)',
                    fontSize: '0.8rem',
                  }}
                >
                  <span style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
                  <span>or enter details manually</span>
                  <span style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} />
                </div>
              </>
            )}
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="form-field">
                <label className="form-label" htmlFor="fullName">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  className="input"
                  placeholder="e.g. Aarav Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                {errors.fullName && <span className="field-error">{errors.fullName}</span>}
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="mobile">
                  Mobile Number
                </label>
                <div className="input-row">
                  <select
                    aria-label="Country code"
                    className="select select-code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                  >
                    <option value="+91">IN +91</option>
                    <option value="+1">US +1</option>
                    <option value="+44">UK +44</option>
                    <option value="+65">SG +65</option>
                  </select>
                  <input
                    id="mobile"
                    type="tel"
                    className="input"
                    placeholder="9876543210"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />
                </div>
                {errors.mobile && <span className="field-error">{errors.mobile}</span>}
              </div>

              <div className="form-field full">
                <label className="form-label" htmlFor="email">
                  Gmail / Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  className="input"
                  placeholder="yourname@gmail.com"
                  value={email}
                  readOnly={Boolean(googleUser)}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            {submitError && (
              <div className="field-error" style={{ marginTop: 12, fontSize: '0.86rem' }} role="alert">
                {submitError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
              style={{
                width: '100%',
                marginTop: 18,
                padding: '13px 20px',
                opacity: isSubmitting ? 0.7 : 1,
              }}
            >
              <span>{isSubmitting ? 'Reserving Slot...' : 'Reserve Slot & Continue'}</span>
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
