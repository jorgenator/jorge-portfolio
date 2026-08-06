const stackItems = [
  {
    title: 'React',
    svg: (
      <svg viewBox="0 0 24 24" width="30" height="30" fill="#61DAFB">
        <circle cx="12" cy="12" r="2.1" />
        <g fill="none" stroke="#61DAFB" strokeWidth="1">
          <ellipse cx="12" cy="12" rx="11" ry="4.2" />
          <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)" />
        </g>
      </svg>
    ),
  },
  {
    title: 'Next.js',
    svg: (
      <svg viewBox="0 0 24 24" width="30" height="30" style={{ background: '#fff', borderRadius: '50%', padding: '3px' }}>
        <circle cx="12" cy="12" r="12" fill="#000" />
        <path d="M9 8v8M9 8l7 8M15 8v6.5" stroke="#fff" strokeWidth="1.1" fill="none" />
      </svg>
    ),
  },
  {
    title: 'TypeScript',
    svg: (
      <svg viewBox="0 0 24 24" width="30" height="30">
        <rect width="24" height="24" rx="3" fill="#3178C6" />
        <text x="12" y="17.5" fontFamily="Arial,sans-serif" fontSize="11" fontWeight="700" fill="#fff" textAnchor="middle">TS</text>
      </svg>
    ),
  },
  {
    title: 'JavaScript',
    svg: (
      <svg viewBox="0 0 24 24" width="30" height="30">
        <rect width="24" height="24" rx="3" fill="#F7DF1E" />
        <text x="12" y="17.5" fontFamily="Arial,sans-serif" fontSize="11" fontWeight="700" fill="#000" textAnchor="middle">JS</text>
      </svg>
    ),
  },
  {
    title: 'Tailwind CSS',
    svg: (
      <svg viewBox="0 0 24 24" width="30" height="30" fill="#38BDF8">
        <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.75.2 1.3.75 1.9 1.35C13.3 10.8 14.4 12 16.9 12c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.75-.2-1.3-.75-1.9-1.35C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.75.2 1.3.75 1.9 1.35C8.3 16.8 9.4 18 11.9 18c2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.75-.2-1.3-.75-1.9-1.35C10.6 13.2 9.5 12 7 12z" />
      </svg>
    ),
  },
  {
    title: 'Figma',
    svg: (
      <svg viewBox="0 0 24 24" width="26" height="30">
        <path d="M8 24a4 4 0 0 0 4-4v-4H8a4 4 0 0 0 0 8z" fill="#0ACF83" />
        <path d="M4 12a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z" fill="#A259FF" />
        <path d="M4 4a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z" fill="#F24E1E" />
        <path d="M12 0h4a4 4 0 0 1 0 8h-4V0z" fill="#FF7262" />
        <circle cx="16" cy="12" r="4" fill="#1ABCFE" />
      </svg>
    ),
  },
  {
    title: 'Python',
    svg: (
      <svg viewBox="0 0 128 128" width="30" height="30">
        <defs>
          <linearGradient id="pyBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#387EB8" /><stop offset="1" stopColor="#366994" />
          </linearGradient>
          <linearGradient id="pyYellow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFE052" /><stop offset="1" stopColor="#FFC331" />
          </linearGradient>
        </defs>
        <path fill="url(#pyBlue)" d="M63.4 2c-5.3 0-10.3.5-14.7 1.2C35.7 5.5 33.4 10.4 33.4 19.4v11.9h30.6v3.9H21.9c-9 0-16.9 5.4-19.3 15.7-2.8 11.8-2.9 19.2 0 31.5C4.7 111.5 9.9 118 18.9 118h10.5V103.7c0-10.2 8.9-19.2 19.3-19.2h30.6c8.7 0 15.6-7.2 15.6-15.9V19.4c0-8.5-7.2-14.9-15.6-16.2C73.6 2.5 68.7 2 63.4 2zM46.9 11.3c3.2 0 5.8 2.7 5.8 5.9 0 3.3-2.6 5.9-5.8 5.9-3.2 0-5.8-2.6-5.8-5.9 0-3.3 2.6-5.9 5.8-5.9z" />
        <path fill="url(#pyYellow)" d="M98.1 35.2v13.9c0 10.7-9 19.4-19.3 19.4H48.2c-8.5 0-15.6 7.3-15.6 15.9v29.8c0 8.5 7.4 13.5 15.6 15.9 9.9 2.9 19.4 3.4 30.6 0 7.9-2.3 15.6-6.9 15.6-15.9V108h-30.6v-3.9h45.9c9 0 12.3-6.3 15.4-15.7 3.2-9.7 3.1-19 0-31.5-2.2-9.2-6.4-15.7-15.4-15.7h-11.6zM80.5 105.6c3.2 0 5.8 2.6 5.8 5.9 0 3.3-2.6 6-5.8 6-3.2 0-5.8-2.7-5.8-6 0-3.3 2.6-5.9 5.8-5.9z" />
      </svg>
    ),
  },
]

export default function Stack({ t }) {
  return (
    <section id="stack" style={{ paddingBottom: '2rem' }}>
      <div className="stack-label">{t.stackLabel}</div>
      <div className="stack-row">
        {stackItems.map((item) => (
          <div className="stack-tile" title={item.title} key={item.title}>
            {item.svg}
          </div>
        ))}
      </div>
    </section>
  )
}
