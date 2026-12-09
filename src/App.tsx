import { useEffect, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2 } from 'lucide-react';
import { EVENT_DATA } from './data/eventData';
import { Navbar } from './components/Navbar';
import { WelcomeModal } from './components/WelcomeModal';
import { HeroSection } from './components/HeroSection';
import { RegistrationCard, RegistrationInfo } from './components/RegistrationCard';
import { ChecklistCard, StepKey } from './components/ChecklistCard';
import { AmbassadorCard } from './components/AmbassadorCard';
import { ParticipantsGuide } from './components/ParticipantsGuide';
import { RulesAndHighlights } from './components/RulesAndHighlights';
import { Footer } from './components/Footer';
import { LoginModal } from './components/LoginModal';
import { GoogleUserProfile } from './components/GoogleSignInButton';

const STORAGE_KEYS = {
  theme: 'gsa_fun_night_theme',
  registration: 'gsa_fun_night_registration',
  steps: 'gsa_fun_night_steps',
  modalSeen: 'gsa_fun_night_modal_seen',
  authUser: 'gsa_fun_night_auth_user',
};

const DEFAULT_STEPS: Record<StepKey, boolean> = {
  registered: false,
  preSurvey: false,
  feedback: false,
  whatsapp: false,
};

function downloadCalendarFile() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Google GSA//Year-End Fun Night 2026//EN',
    'BEGIN:VEVENT',
    'UID:gsa-year-end-fun-night-2026@geministudentambassador.com',
    'DTSTAMP:20261208T180000Z',
    'DTSTART:20261212T133000Z',
    'DTEND:20261212T153000Z',
    `SUMMARY:${EVENT_DATA.title}`,
    `DESCRIPTION:Hosted by ${EVENT_DATA.ambassador.name} (GID ${EVENT_DATA.ambassador.gid}). WhatsApp Community: ${EVENT_DATA.links.whatsapp}`,
    `URL:${EVENT_DATA.links.whatsapp}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Google-GSA-Year-End-Fun-Night-2026.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [registration, setRegistration] = useState<RegistrationInfo | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.registration);
      return saved ? (JSON.parse(saved) as RegistrationInfo) : null;
    } catch {
      return null;
    }
  });

  const [steps, setSteps] = useState<Record<StepKey, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.steps);
      return saved ? { ...DEFAULT_STEPS, ...JSON.parse(saved) } : DEFAULT_STEPS;
    } catch {
      return DEFAULT_STEPS;
    }
  });

  const [isModalOpen, setIsModalOpen] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_KEYS.modalSeen) !== 'true';
  });

  const [authUser, setAuthUser] = useState<GoogleUserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.authUser);
      return saved ? (JSON.parse(saved) as GoogleUserProfile) : null;
    } catch {
      return null;
    }
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [liveRegisteredCount, setLiveRegisteredCount] = useState<number | null>(null);

  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.steps, JSON.stringify(steps));
  }, [steps]);

  const fetchLiveCount = useCallback(async () => {
    if (!EVENT_DATA.registrationWebhookUrl) {
      setLiveRegisteredCount(steps.registered ? 1 : 0);
      return;
    }
    try {
      const separator = EVENT_DATA.registrationWebhookUrl.includes('?') ? '&' : '?';
      const res = await fetch(`${EVENT_DATA.registrationWebhookUrl}${separator}t=${Date.now()}`);
      if (res.ok) {
        const data = (await res.json()) as { count?: number };
        if (typeof data.count === 'number') {
          setLiveRegisteredCount(data.count);
          return;
        }
      }
      setLiveRegisteredCount((prev) => prev ?? 0);
    } catch {
      setLiveRegisteredCount((prev) => prev ?? 0);
    }
  }, [steps.registered]);

  useEffect(() => {
    void fetchLiveCount();
  }, [fetchLiveCount]);

  useEffect(() => {
    if (!isModalOpen) return;
    void fetchLiveCount();
    const interval = window.setInterval(() => {
      void fetchLiveCount();
    }, 10000);
    return () => window.clearInterval(interval);
  }, [isModalOpen, fetchLiveCount]);

  const fireCelebration = () => {
    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.68 },
      colors: ['#4285F4', '#EA4335', '#FBBC04', '#34A853', '#A855F7'],
    });
  };

  const markStepComplete = (key: StepKey) => {
    setSteps((prev) => {
      if (prev[key]) return prev;
      const next = { ...prev, [key]: true };
      if (Object.values(next).every(Boolean)) {
        fireCelebration();
      }
      return next;
    });
  };

  const handleToggleStep = (key: StepKey) => {
    setSteps((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (Object.values(next).every(Boolean)) {
        fireCelebration();
      }
      return next;
    });
  };

  const handleRegister = async (info: RegistrationInfo) => {
    if (EVENT_DATA.registrationWebhookUrl) {
      const response = await fetch(EVENT_DATA.registrationWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          ...info,
          ambassadorName: EVENT_DATA.ambassador.name,
          ambassadorGid: EVENT_DATA.ambassador.gid,
          eventTitle: EVENT_DATA.title,
        }),
      });
      if (!response.ok) {
        throw new Error('Registration request failed');
      }
      try {
        const result = (await response.json()) as { count?: number };
        if (typeof result.count === 'number') {
          setLiveRegisteredCount(result.count);
        }
      } catch {
        // Ignore JSON parse issues if Apps Script returns plain text
      }
    } else {
      setLiveRegisteredCount((prev) => (prev ?? 0) + 1);
    }

    setRegistration(info);
    localStorage.setItem(STORAGE_KEYS.registration, JSON.stringify(info));
    markStepComplete('registered');
    showToast('Slot reserved! Your Digital Pass is ready.');
  };

  const handleResetRegistration = () => {
    setRegistration(null);
    localStorage.removeItem(STORAGE_KEYS.registration);
  };

  const handleGoogleLogin = (profile: GoogleUserProfile) => {
    setAuthUser(profile);
    localStorage.setItem(STORAGE_KEYS.authUser, JSON.stringify(profile));
    showToast(`Signed in as ${profile.name}`);
  };

  const handleLogout = () => {
    setAuthUser(null);
    localStorage.removeItem(STORAGE_KEYS.authUser);
    showToast('Signed out');
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    localStorage.setItem(STORAGE_KEYS.modalSeen, 'true');
  };

  const handleStartRegisterFromModal = () => {
    handleCloseModal();
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleMarkAppliedFromModal = () => {
    markStepComplete('registered');
    handleCloseModal();
    showToast('Marked as applied! Complete the checklist below.');
  };

  const handleShare = async () => {
    const shareText = `${EVENT_DATA.title}\nDate: ${EVENT_DATA.dateDisplay}\nHost: ${EVENT_DATA.ambassador.name} (GID ${EVENT_DATA.ambassador.gid})\nWhatsApp: ${EVENT_DATA.links.whatsapp}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: EVENT_DATA.title,
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // User cancelled or unsupported; fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      showToast('Event invite copied to clipboard!');
    } catch {
      showToast('Share link ready!');
    }
  };

  const handleAddToCalendar = () => {
    downloadCalendarFile();
    showToast('Calendar invite (.ics) downloaded!');
  };

  const completedCount = Object.values(steps).filter(Boolean).length;

  return (
    <>
      <div className="aurora-bg" aria-hidden="true">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
        <div className="aurora-blob aurora-blob-3" />
      </div>

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        completedCount={completedCount}
        totalSteps={4}
        onShare={handleShare}
        onOpenModal={() => {
          setIsModalOpen(true);
          void fetchLiveCount();
        }}
        authUser={authUser}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onLogout={handleLogout}
      />

      <main>
        <HeroSection
          onStepLinkClick={(step) => markStepComplete(step)}
          onAddToCalendar={handleAddToCalendar}
        />

        <div className="container workspace-grid">
          <div className="main-col">
            <RegistrationCard
              registration={registration}
              authUser={authUser}
              onRegister={handleRegister}
              onResetRegistration={handleResetRegistration}
              onOpenPreSurvey={() => markStepComplete('preSurvey')}
            />

            <ChecklistCard
              steps={steps}
              onToggleStep={handleToggleStep}
              onActionStep={(step) => markStepComplete(step)}
            />

            <ParticipantsGuide onCopy={showToast} />

            <RulesAndHighlights />
          </div>

          <div className="side-col">
            <div className="side-sticky">
              <AmbassadorCard onCopy={showToast} />
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <WelcomeModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onStartRegister={handleStartRegisterFromModal}
        onMarkApplied={handleMarkAppliedFromModal}
        liveRegisteredCount={liveRegisteredCount}
        completedCount={completedCount}
        totalSteps={4}
        isRegistered={steps.registered}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={handleGoogleLogin}
        onNotice={showToast}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} color="var(--google-green)" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
