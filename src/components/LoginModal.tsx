import { X, ShieldCheck } from 'lucide-react';
import { GoogleSignInButton, GoogleUserProfile } from './GoogleSignInButton';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (profile: GoogleUserProfile) => void;
  onNotice: (message: string) => void;
}

export function LoginModal({ isOpen, onClose, onSuccess, onNotice }: LoginModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="login-modal-title">
      <div className="glass-card modal-card" style={{ maxWidth: 420 }}>
        <button
          type="button"
          className="btn-icon"
          onClick={onClose}
          aria-label="Close sign in dialog"
          style={{ position: 'absolute', top: 18, right: 18, width: 34, height: 34 }}
        >
          <X size={16} />
        </button>

        <div className="hero-badges" style={{ marginBottom: 14 }}>
          <span className="badge badge-google">
            <ShieldCheck size={13} />
            WEBSITE LOGIN
          </span>
        </div>

        <h2 id="login-modal-title" style={{ fontSize: '1.45rem', marginBottom: 8 }}>
          Sign in with Google
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0 0 20px' }}>
          Sign in to your account on this website to keep your profile ready and auto-fill your
          event registration form.
        </p>

        <GoogleSignInButton
          onSuccess={(profile) => {
            onSuccess(profile);
            onClose();
          }}
          onNotice={onNotice}
        />
      </div>
    </div>
  );
}
