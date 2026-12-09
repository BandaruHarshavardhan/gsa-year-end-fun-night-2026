import { useEffect, useRef } from 'react';
import { EVENT_DATA } from '../data/eventData';

export interface GoogleUserProfile {
  name: string;
  email: string;
  picture?: string;
}

interface GoogleSignInButtonProps {
  onSuccess: (profile: GoogleUserProfile) => void;
  onNotice: (message: string) => void;
}

interface GoogleAccountsId {
  initialize: (config: {
    client_id: string;
    callback: (response: { credential?: string }) => void;
  }) => void;
  renderButton: (
    parent: HTMLElement,
    options: {
      theme?: 'outline' | 'filled_blue' | 'filled_black';
      size?: 'large' | 'medium' | 'small';
      text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
      shape?: 'pill' | 'rectangular';
      width?: number;
    }
  ) => void;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: GoogleAccountsId;
      };
    };
  }
}

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function GoogleSignInButton({ onSuccess, onNotice }: GoogleSignInButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const clientId = EVENT_DATA.googleClientId;

  useEffect(() => {
    if (!clientId || !containerRef.current) return;

    const initGsi = () => {
      const idApi = window.google?.accounts?.id;
      if (!idApi || !containerRef.current) return false;

      idApi.initialize({
        client_id: clientId,
        callback: (response) => {
          if (!response.credential) {
            onNotice('Google Sign-In did not return a credential.');
            return;
          }
          const payload = decodeJwtPayload(response.credential);
          if (!payload || typeof payload.email !== 'string') {
            onNotice('Unable to read Google account details.');
            return;
          }
          onSuccess({
            name: typeof payload.name === 'string' ? payload.name : payload.email.split('@')[0],
            email: payload.email,
            picture: typeof payload.picture === 'string' ? payload.picture : undefined,
          });
        },
      });

      const buttonWidth = Math.min(320, Math.max(220, containerRef.current.clientWidth || 260));
      containerRef.current.innerHTML = '';
      idApi.renderButton(containerRef.current, {
        theme: 'outline',
        size: 'large',
        text: 'continue_with',
        shape: 'pill',
        width: buttonWidth,
      });
      return true;
    };

    if (!initGsi()) {
      const interval = window.setInterval(() => {
        if (initGsi()) {
          window.clearInterval(interval);
        }
      }, 250);
      return () => window.clearInterval(interval);
    }
  }, [clientId, onSuccess, onNotice]);

  if (clientId) {
    return (
      <div
        ref={containerRef}
        style={{ display: 'flex', justifyContent: 'center', minHeight: 44 }}
      />
    );
  }

  return (
    <button
      type="button"
      className="btn btn-secondary"
      style={{
        width: '100%',
        padding: '12px 18px',
        background: '#ffffff',
        color: '#1f2937',
        borderColor: 'rgba(15, 23, 42, 0.14)',
      }}
      onClick={() =>
        onNotice('Add VITE_GOOGLE_CLIENT_ID in .env to activate live Google Sign-In.')
      }
    >
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
        />
      </svg>
      <span>Continue with Google</span>
    </button>
  );
}
