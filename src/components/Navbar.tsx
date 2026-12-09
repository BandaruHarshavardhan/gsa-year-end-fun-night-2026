import { Moon, Sun, Share2, CheckCircle2, Sparkles, LogIn, LogOut } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';
import { GoogleUserProfile } from './GoogleSignInButton';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  completedCount: number;
  totalSteps: number;
  onShare: () => void;
  onOpenModal: () => void;
  authUser: GoogleUserProfile | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export function Navbar({
  theme,
  onToggleTheme,
  completedCount,
  totalSteps,
  onShare,
  onOpenModal,
  authUser,
  onOpenLogin,
  onLogout,
}: NavbarProps) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <div className="google-dots" aria-hidden="true">
            <span style={{ background: 'var(--google-blue)' }} />
            <span style={{ background: 'var(--google-red)' }} />
            <span style={{ background: 'var(--google-yellow)' }} />
            <span style={{ background: 'var(--google-green)' }} />
          </div>
          <span>{EVENT_DATA.shortTitle}</span>
        </a>

        <div className="nav-actions">
          <a href="#guide" className="badge nav-hide-mobile" title="Jump to Participant Guide">
            <span>Guide</span>
          </a>

          <a href="#checklist" className="badge nav-hide-mobile" title="View your participation progress">
            <CheckCircle2 size={14} color="var(--google-green)" />
            <span>
              {completedCount}/{totalSteps} Done
            </span>
          </a>

          <button
            type="button"
            className="btn btn-secondary nav-hide-mobile"
            onClick={onOpenModal}
          >
            <Sparkles size={15} color="var(--google-yellow)" />
            <span>Event Status</span>
          </button>

          {authUser ? (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span className="badge" title={authUser.email}>
                {authUser.picture && (
                  <img
                    src={authUser.picture}
                    alt={authUser.name}
                    style={{ width: 18, height: 18, borderRadius: '50%' }}
                  />
                )}
                <span>{authUser.name.split(' ')[0]}</span>
              </span>
              <button
                type="button"
                className="btn-icon"
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
                style={{ width: 34, height: 34 }}
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: '8px 14px', fontSize: '0.84rem' }}
              onClick={onOpenLogin}
            >
              <LogIn size={15} />
              <span>Sign In</span>
            </button>
          )}

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onShare}
            aria-label="Share event"
          >
            <Share2 size={15} />
            <span className="nav-hide-mobile">Share</span>
          </button>

          <button
            type="button"
            className="btn-icon"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
