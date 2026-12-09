import { Mail, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { EVENT_DATA } from '../data/eventData';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
            {EVENT_DATA.title}
          </div>
          <div>
            Hosted by Google Student Ambassador <strong>{EVENT_DATA.ambassador.name}</strong> (GID{' '}
            {EVENT_DATA.ambassador.gid})
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 8 }}>
            <a
              href={`mailto:${EVENT_DATA.ambassador.email}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <Mail size={14} />
              <span>{EVENT_DATA.ambassador.email}</span>
            </a>
            <a
              href={`tel:${EVENT_DATA.ambassador.mobile.replace(/\s+/g, '')}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <Phone size={14} />
              <span>{EVENT_DATA.ambassador.mobile}</span>
            </a>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <a
            href={EVENT_DATA.links.preSurvey}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{ padding: '8px 14px', fontSize: '0.82rem' }}
          >
            <span>Pre-Survey</span>
            <ExternalLink size={13} />
          </a>
          <a
            href={EVENT_DATA.links.feedback}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{ padding: '8px 14px', fontSize: '0.82rem' }}
          >
            <span>Feedback</span>
            <ExternalLink size={13} />
          </a>
          <a
            href={EVENT_DATA.links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
            style={{ padding: '8px 14px', fontSize: '0.82rem' }}
          >
            <MessageCircle size={14} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
