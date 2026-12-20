type Name =
  | 'gmail' | 'x' | 'instagram' | 'tiktok' | 'dribbble' | 'facebook' | 'youtube' | 'discord' | 'github'
  | 'notion' | 'slack' | 'framer' | 'googledocs' | 'zapier' | 'wordpress'

/** Simplified brand marks, drawn inline so nothing is loaded from a CDN. */
export function BrandIcon({ name, size = 26 }: { name: Name; size?: number }) {
  const s = { width: size, height: size, display: 'block' } as const
  switch (name) {
    case 'gmail':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 6.5 12 13l10-6.5V18a1 1 0 0 1-1 1h-2V9.6l-7 4.5-7-4.5V19H3a1 1 0 0 1-1-1V6.5Z" fill="#EA4335" />
          <path d="M2 6.5V18a1 1 0 0 0 1 1h2V9.6L2 6.5Z" fill="#4285F4" />
          <path d="M22 6.5V18a1 1 0 0 1-1 1h-2V9.6l3-3.1Z" fill="#34A853" />
          <path d="M2 6.5 5 9V5.8L2.6 4.2A1 1 0 0 0 2 5v1.5Z" fill="#FBBC05" />
        </svg>
      )
    case 'x':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.5 3h3l-6.6 7.6L21.8 21h-6l-4.7-6.1L5.6 21h-3l7-8-6.7-10h6.1l4.3 5.6L17.5 3Zm-1 16h1.7L7.6 4.7H5.8L16.5 19Z" fill="#0F1419" />
        </svg>
      )
    case 'instagram':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <linearGradient id="ig" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#FEDA75" />
              <stop offset=".3" stopColor="#FA7E1E" />
              <stop offset=".6" stopColor="#D62976" />
              <stop offset="1" stopColor="#962FBF" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig)" />
          <circle cx="12" cy="12" r="4.6" fill="none" stroke="#fff" strokeWidth="1.8" />
          <circle cx="17.4" cy="6.6" r="1.3" fill="#fff" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15.6 3c.3 2.2 1.6 3.6 3.8 3.8v2.6c-1.4.1-2.7-.3-3.9-1.1v5.9c0 3.2-2.2 5.8-5.4 5.8A5.3 5.3 0 0 1 4.8 15c0-3.1 2.6-5.5 5.9-5.2v2.7c-.4-.1-.8-.2-1.2-.2-1.5 0-2.6 1.2-2.6 2.7 0 1.5 1.2 2.7 2.7 2.7 1.6 0 2.6-1.1 2.6-2.9V3h3.4Z" fill="#0F1419" />
          <path d="M15.6 3c.3 2.2 1.6 3.6 3.8 3.8v2.6c-1.4.1-2.7-.3-3.9-1.1" fill="#25F4EE" opacity=".85" />
        </svg>
      )
    case 'dribbble':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#EA4C89" />
          <path d="M4.6 8.4c3.6.4 7.4-.2 10.4-2M3.2 13.4c4-1.2 8.6-.4 11.6 3.4M9 3.2c3.4 4.4 5.4 9.6 5.6 15" stroke="#fff" strokeWidth="1.5" fill="none" />
        </svg>
      )
    case 'facebook':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#1877F2" />
          <path d="M13.6 21v-7h2.3l.4-2.8h-2.7V9.4c0-.8.2-1.3 1.3-1.3h1.5V5.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4v2.7H8v2.8h2.5V21h3.1Z" fill="#fff" />
        </svg>
      )
    case 'youtube':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="4.4" fill="#FF0000" />
          <path d="m10.4 9.2 4.6 2.8-4.6 2.8V9.2Z" fill="#fff" />
        </svg>
      )
    case 'discord':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="3" width="20" height="18" rx="6" fill="#5865F2" />
          <ellipse cx="9" cy="12.4" rx="1.5" ry="1.9" fill="#fff" />
          <ellipse cx="15" cy="12.4" rx="1.5" ry="1.9" fill="#fff" />
          <path d="M7 8.4c3.2-1.3 6.8-1.3 10 0M7.6 17c2.9 1 5.9 1 8.8 0" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </svg>
      )
    case 'github':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#181717" />
          <path d="M12 5.2a6.9 6.9 0 0 0-2.2 13.4c.3.1.5-.1.5-.4v-1.4c-1.9.4-2.3-.9-2.3-.9-.3-.8-.8-1-.8-1-.6-.4 0-.4 0-.4.7 0 1.1.7 1.1.7.6 1 1.6.7 2 .6.1-.5.3-.8.5-1-1.6-.2-3.2-.8-3.2-3.5 0-.8.3-1.4.7-1.9-.1-.2-.3-.9.1-1.9 0 0 .6-.2 2 .7a6.6 6.6 0 0 1 3.5 0c1.4-.9 2-.7 2-.7.4 1 .2 1.7.1 1.9.4.5.7 1.1.7 1.9 0 2.7-1.6 3.3-3.2 3.5.3.2.5.7.5 1.4v2c0 .3.1.5.5.4A6.9 6.9 0 0 0 12 5.2Z" fill="#fff" />
        </svg>
      )
    case 'notion':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#fff" stroke="#181818" strokeWidth="1.4" />
          <path d="M8 17V7.5l7 8V7" stroke="#181818" strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'slack':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <rect x="9.4" y="2" width="3.2" height="8" rx="1.6" fill="#36C5F0" />
          <rect x="14" y="9.4" width="8" height="3.2" rx="1.6" fill="#2EB67D" />
          <rect x="11.4" y="14" width="3.2" height="8" rx="1.6" fill="#ECB22E" />
          <rect x="2" y="11.4" width="8" height="3.2" rx="1.6" fill="#E01E5A" />
        </svg>
      )
    case 'framer':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 2h12v7H12l-6-7Zm0 7h6l6 7h-6v6l-6-7V9Z" fill="#181818" />
        </svg>
      )
    case 'googledocs':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 2h8l5 5v15H6V2Z" fill="#4285F4" />
          <path d="M14 2l5 5h-5V2Z" fill="#A1C2FA" />
          <path d="M9 11h7M9 14h7M9 17h4" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      )
    case 'zapier':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.6l1.6 5.4 5.4-1.6-3.4 4.4 4.6 3.2-5.6.5.6 5.6-3.2-4.6-4.4 3.4 1.6-5.4L4 12l5.4-1.6L7.8 5l4.4 3.4L12 2.6Z" fill="#FF4F00" opacity=".9" />
        </svg>
      )
    case 'wordpress':
      return (
        <svg style={s} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#21759B" />
          <path d="M12 4.4a7.6 7.6 0 0 0-3 14.6l-2.6-7.2A7.6 7.6 0 0 1 12 4.4Zm5.9 3.2c.4.8.6 1.6.6 2.5 0 1.3-.4 2.6-1 3.9l-1.9 5.4 3.6-3.4c1-1.6 1.5-3.3 1.5-5.1 0-1.2-.4-2.4-1-3.5l-1.8 2.2Zm-4.7 4.9 2.1 6.1c.5-.3 1-.7 1.4-1.1l-2.6-7.4-1.3 3.6.4-1.2Z" fill="#fff" />
        </svg>
      )
  }
}

export type BrandName = Name
