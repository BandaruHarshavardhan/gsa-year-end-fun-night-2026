import { ShieldCheck, Sparkles, Clock, Users } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export function RulesAndHighlights() {
  return (
    <section className="glass-card section-card">
      <div className="section-header">
        <div>
          <div className="section-kicker">Event Essentials</div>
          <h2 className="section-title">What to Know Before We Start</h2>
        </div>
      </div>

      <div className="highlights-grid">
        <div className="highlight-box">
          <h4>
            <ShieldCheck size={17} color="var(--google-blue)" />
            Same Email Everywhere
          </h4>
          <p>
            Use the exact same Full Name &amp; Gmail address across Registration, Pre-Survey, and
            Participants Feedback so your attendance matches.
          </p>
        </div>

        <div className="highlight-box">
          <h4>
            <Sparkles size={17} color="var(--google-yellow)" />
            Year-End Fun Night Vibes
          </h4>
          <p>
            Expect interactive Gemini activities, fun community games, and a year-end celebration
            with fellow student builders.
          </p>
        </div>

        <div className="highlight-box">
          <h4>
            <Clock size={17} color="var(--google-green)" />
            12 Dec 2026 · 7:00 PM IST
          </h4>
          <p>
            Join at least 5–10 minutes early. The live session link and announcements will be
            shared in the WhatsApp Community.
          </p>
        </div>

        <div className="highlight-box">
          <h4>
            <Users size={17} color="var(--gemini-purple)" />
            Ambassador Attribution
          </h4>
          <p>
            When asked for Ambassador details in the forms, enter{' '}
            <strong>{EVENT_DATA.ambassador.name}</strong> and GID{' '}
            <strong>{EVENT_DATA.ambassador.gid}</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}
