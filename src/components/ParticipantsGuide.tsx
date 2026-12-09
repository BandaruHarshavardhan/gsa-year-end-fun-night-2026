import { useState } from 'react';
import {
  BookOpen,
  Copy,
  Check,
  Download,
  ExternalLink,
  Sparkles,
  FileText,
  Image as ImageIcon,
  Music,
  Trophy,
  Send,
} from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

interface ParticipantsGuideProps {
  onCopy: (message: string) => void;
}

type GuideTab = 'toolkit' | 'prompt' | 'prizes' | 'submit' | 'deck';

const FOCUS_OPTIONS = ['Career', 'Study', 'Skill', 'Health', 'Travel', 'Creative', 'Campus Life'];

export function ParticipantsGuide({ onCopy }: ParticipantsGuideProps) {
  const [activeTab, setActiveTab] = useState<GuideTab>('toolkit');
  const [selectedFocus, setSelectedFocus] = useState<string>('Career');
  const [yearInput, setYearInput] = useState<string>('3rd year');
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const generatedPrompt = `I'm a ${yearInput || '[year]'} student and my focus for 2027 is ${selectedFocus}. Where could I be by December 2027? What do I need to prepare, and what could get in my way?`;

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopiedPrompt(true);
      onCopy('Sample Gemini prompt copied!');
      window.setTimeout(() => setCopiedPrompt(false), 1800);
    } catch {
      onCopy('Unable to copy — please select the prompt manually.');
    }
  };

  return (
    <section id="guide" className="glass-card section-card">
      <div className="section-header">
        <div>
          <div className="section-kicker">Official Session Playbook</div>
          <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={20} color="var(--google-blue)" />
            <span>Participant Guide</span>
          </h2>
          <p className="section-desc">
            Everything you need for <strong>My 2027: Make It Happen Night</strong> — toolkit,
            interactive Gemini prompt builder, prizes, and submission rules.
          </p>
        </div>

        <a
          href={EVENT_DATA.links.guideDeck}
          download="Google-GSA-Participants-Guide-2026.pptx"
          className="btn btn-secondary"
          style={{ padding: '8px 14px', fontSize: '0.82rem' }}
        >
          <Download size={14} />
          <span>Download Deck (.pptx)</span>
        </a>
      </div>

      {/* Tab Bar */}
      <div
        role="tablist"
        aria-label="Participant Guide sections"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 8,
          marginBottom: 18,
          paddingBottom: 14,
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        {(
          [
            { id: 'toolkit', label: '1. Toolkit & Setup' },
            { id: 'prompt', label: '2. Prompt & Doc Script' },
            { id: 'prizes', label: '3. Prizes & Judging' },
            { id: 'submit', label: '4. What to Submit' },
            { id: 'deck', label: '5. View PPTX Deck' },
          ] as Array<{ id: GuideTab; label: string }>
        ).map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '8px 14px', fontSize: '0.84rem' }}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Toolkit & Setup */}
      {activeTab === 'toolkit' && (
        <div>
          <div className="highlights-grid" style={{ marginBottom: 16 }}>
            <div className="highlight-box">
              <h4>
                <Sparkles size={16} color="var(--google-blue)" />
                1. Gemini Chat
              </h4>
              <p>
                Think it through. Pick your 2027 focus (Study, Skill, Health, Travel, Career,
                Creative) and brainstorm your roadmap at{' '}
                <a
                  href={EVENT_DATA.links.gemini}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--google-blue)', textDecoration: 'underline' }}
                >
                  gemini.google.com
                </a>
                .
              </p>
            </div>

            <div className="highlight-box">
              <h4>
                <FileText size={16} color="var(--google-yellow)" />
                2. Google Docs
              </h4>
              <p>
                Write it down. Open a blank Google Doc for your Vision Board script and 15–30s
                motivational track lyrics.
              </p>
            </div>

            <div className="highlight-box">
              <h4>
                <ImageIcon size={16} color="var(--gemini-purple)" />
                3. Nano Banana
              </h4>
              <p>
                See it. Feed your Gemini-written board script into Nano Banana to generate a
                striking 2027 Vision Board.
              </p>
            </div>

            <div className="highlight-box">
              <h4>
                <Music size={16} color="var(--google-green)" />
                4. Lyria
              </h4>
              <p>
                Hear it. Generate an original 15 to 30 second motivational track that matches your
                Vision Board&apos;s energy and motto.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a
              href={EVENT_DATA.links.gemini}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ padding: '9px 16px', fontSize: '0.85rem' }}
            >
              <span>Open Gemini Chat</span>
              <ExternalLink size={14} />
            </a>
            <a
              href={EVENT_DATA.links.visionBoard}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ padding: '9px 16px', fontSize: '0.85rem' }}
            >
              <span>Open Vision Board Task Link</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}

      {/* Tab 2: Prompt & Doc Script */}
      {activeTab === 'prompt' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              padding: 16,
              borderRadius: 'var(--radius-md)',
              background: 'var(--surface-input)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: 10 }}>
              Interactive Gemini Prompt Builder
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              {FOCUS_OPTIONS.map((focus) => (
                <button
                  key={focus}
                  type="button"
                  className={`badge ${selectedFocus === focus ? 'badge-google' : ''}`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setSelectedFocus(focus)}
                >
                  {focus}
                </button>
              ))}
            </div>

            <div style={{ marginBottom: 12 }}>
              <label className="form-label" htmlFor="guide-year-input" style={{ display: 'block', marginBottom: 6 }}>
                Your Year / Role
              </label>
              <input
                id="guide-year-input"
                type="text"
                className="input"
                value={yearInput}
                onChange={(e) => setYearInput(e.target.value)}
                placeholder="e.g. 3rd year / final year"
                style={{ maxWidth: 260 }}
              />
            </div>

            <div
              style={{
                padding: 12,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--surface-elevated)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.88rem',
                marginBottom: 12,
              }}
            >
              &ldquo;{generatedPrompt}&rdquo;
            </div>

            <button type="button" className="btn btn-primary" onClick={handleCopyPrompt}>
              {copiedPrompt ? <Check size={15} /> : <Copy size={15} />}
              <span>{copiedPrompt ? 'Prompt Copied!' : 'Copy Prompt for Gemini'}</span>
            </button>
          </div>

          <div className="highlights-grid">
            <div className="highlight-box">
              <h4>For Your Vision Board (Google Doc)</h4>
              <p>
                <strong>1. Title &amp; Style:</strong> Name your board and pick a look (bold, clean,
                warm, or minimal).
                <br />
                <strong>2. Palette &amp; Motto:</strong> Pick colours and a one-line 2027 motto.
              </p>
            </div>
            <div className="highlight-box">
              <h4>For Your Lyria Track (Google Doc)</h4>
              <p>
                <strong>3. Track Title &amp; Genre:</strong> Choose lo-fi, pop, hip-hop, or
                classical.
                <br />
                <strong>4. Hook &amp; Lyrics:</strong> Write a catchy 3–6 word hook and short lyrics.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Prizes & Judging */}
      {activeTab === 'prizes' && (
        <div className="highlights-grid">
          <div className="highlight-box">
            <h4>
              <Trophy size={16} color="var(--google-yellow)" />
              Google Pixel Phone
            </h4>
            <p>
              Ambassadors pick their campus&apos;s best entry, and one participant from those
              campus picks wins a <strong>Google Pixel phone</strong>!
            </p>
          </div>

          <div className="highlight-box">
            <h4>
              <Sparkles size={16} color="var(--google-blue)" />
              Certificates &amp; Recognition
            </h4>
            <p>
              <strong>Winner&apos;s Certificate</strong> endorsed by the Google Student Ambassador
              Programme, plus <strong>Participation Certificates</strong> for all participants.
            </p>
          </div>

          <div className="highlight-box">
            <h4>60-Second Pitch &amp; Room Vote</h4>
            <p>
              Present your Vision Board + Google Doc in 60 seconds and play your Lyria track. The
              room votes: <strong>Pin It or Rewind!</strong>
            </p>
          </div>

          <div className="highlight-box">
            <h4>What Judges Look For</h4>
            <p>
              Clarity &amp; specificity of your 2027 plan, Vision Board quality, track-to-board
              match, and Gemini at the centre of your work.
            </p>
          </div>
        </div>
      )}

      {/* Tab 4: What to Submit */}
      {activeTab === 'submit' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="highlights-grid">
            <div className="highlight-box">
              <h4>
                <Send size={16} color="var(--google-green)" />
                3 Required Proofs
              </h4>
              <p>
                1. <strong>Google Doc Link</strong> (board &amp; track details)
                <br />
                2. <strong>Nano Banana Vision Board</strong>
                <br />
                3. <strong>Lyria 15–30s Motivational Track</strong>
              </p>
            </div>
            <div className="highlight-box">
              <h4>Best Practices</h4>
              <p>
                Make goals specific (e.g. &ldquo;Run a 10K by August&rdquo;), stress-test your plan
                with Gemini, and submit everything in the Participants Feedback form after the event
                session ends.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: View PPTX Deck */}
      {activeTab === 'deck' && (() => {
        const isLocal =
          typeof window !== 'undefined' &&
          (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
        const deckUrl =
          typeof window !== 'undefined'
            ? `${window.location.origin}${EVENT_DATA.links.guideDeck}`
            : '';
        const viewerUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(deckUrl)}`;

        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {isLocal ? (
              <div className="highlight-box">
                <h4>Live PPTX Preview Available on Deployed Site</h4>
                <p style={{ marginBottom: 12 }}>
                  Microsoft&apos;s online PPTX viewer requires a public HTTPS URL, so it renders
                  automatically on your deployed Vercel site. Locally, you can download the deck
                  directly below.
                </p>
                <a
                  href={EVENT_DATA.links.guideDeck}
                  download="Google-GSA-Participants-Guide-2026.pptx"
                  className="btn btn-primary"
                >
                  <Download size={15} />
                  <span>Download Deck (.pptx)</span>
                </a>
              </div>
            ) : (
              <>
                <div
                  style={{
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--surface-input)',
                  }}
                >
                  <iframe
                    src={viewerUrl}
                    title="Participant Guide Presentation"
                    width="100%"
                    height="460"
                    style={{ border: 0, display: 'block' }}
                    allowFullScreen
                  />
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <a
                    href={EVENT_DATA.links.guideDeck}
                    download="Google-GSA-Participants-Guide-2026.pptx"
                    className="btn btn-primary"
                    style={{ padding: '9px 16px', fontSize: '0.85rem' }}
                  >
                    <Download size={14} />
                    <span>Download Deck (.pptx)</span>
                  </a>
                  <a
                    href={viewerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ padding: '9px 16px', fontSize: '0.85rem' }}
                  >
                    <span>Open Fullscreen</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </>
            )}
          </div>
        );
      })()}
    </section>
  );
}
