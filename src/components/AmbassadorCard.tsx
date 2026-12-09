import { useState } from 'react';
import { Check, Copy, ClipboardList, MessageCircle } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

interface AmbassadorCardProps {
  onCopy: (label: string) => void;
}

export function AmbassadorCard({ onCopy }: AmbassadorCardProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const fields = [
    { id: 'name', label: 'Ambassador Name', value: EVENT_DATA.ambassador.name },
    { id: 'email', label: 'Ambassador Email', value: EVENT_DATA.ambassador.email },
    { id: 'gid', label: 'Ambassador GID', value: EVENT_DATA.ambassador.gid },
    { id: 'mobile', label: 'Mobile Number', value: EVENT_DATA.ambassador.mobile },
  ];

  const handleCopyValue = async (id: string, label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(id);
      onCopy(`${label} copied!`);
      window.setTimeout(() => setCopiedField(null), 1600);
    } catch {
      onCopy(`Copy failed — please select ${label} manually.`);
    }
  };

  const handleCopyAll = async () => {
    const summary = [
      `Ambassador Name: ${EVENT_DATA.ambassador.name}`,
      `Email: ${EVENT_DATA.ambassador.email}`,
      `GID: ${EVENT_DATA.ambassador.gid}`,
      `Mobile: ${EVENT_DATA.ambassador.mobile}`,
    ].join('\n');
    await handleCopyValue('all', 'All Ambassador details', summary);
  };

  return (
    <aside id="ambassador" className="glass-card section-card">
      <div className="section-header" style={{ marginBottom: 14 }}>
        <div>
          <div className="section-kicker">Click to Copy</div>
          <h2 className="section-title">Ambassador Details</h2>
          <p className="section-desc">
            Required in Pre-Survey &amp; Feedback forms. Tap any row to copy accurately.
          </p>
        </div>
      </div>

      <div className="copy-list">
        {fields.map((field) => {
          const isCopied = copiedField === field.id;
          return (
            <button
              key={field.id}
              type="button"
              className="copy-row"
              onClick={() => handleCopyValue(field.id, field.label, field.value)}
              style={{ textAlign: 'left', width: '100%' }}
            >
              <div style={{ minWidth: 0 }}>
                <div className="copy-label">{field.label}</div>
                <div className="copy-value">{field.value}</div>
              </div>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: isCopied ? 'rgba(52, 168, 83, 0.16)' : 'var(--surface-elevated)',
                  color: isCopied ? 'var(--google-green)' : 'var(--text-secondary)',
                  flexShrink: 0,
                }}
              >
                {isCopied ? <Check size={16} /> : <Copy size={15} />}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
        <button type="button" className="btn btn-primary" onClick={handleCopyAll}>
          <ClipboardList size={15} />
          <span>{copiedField === 'all' ? 'Copied All!' : 'Copy All'}</span>
        </button>

        <a
          href={EVENT_DATA.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
        >
          <MessageCircle size={15} />
          <span>WhatsApp</span>
        </a>
      </div>
    </aside>
  );
}
