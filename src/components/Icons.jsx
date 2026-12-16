const base = (size) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
})

export const Pin = ({ size = 18 }) => (
  <svg {...base(size)}>
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
)

export const Bed = ({ size = 18 }) => (
  <svg {...base(size)}>
    <path d="M3 18v-7h13a4 4 0 0 1 4 4v3" />
    <path d="M3 11V7" />
    <path d="M3 18h18" />
    <path d="M7 11V9h5v2" />
  </svg>
)

export const Bath = ({ size = 18 }) => (
  <svg {...base(size)}>
    <path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3Z" />
    <path d="M7 12V6a2 2 0 0 1 4 0" />
    <path d="M7 19v2M17 19v2" />
  </svg>
)

export const Area = ({ size = 18 }) => (
  <svg {...base(size)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
    <path d="M8 3.5v3M3.5 8h3M16 20.5v-3M20.5 16h-3" />
  </svg>
)

export const Heart = ({ size = 20, filled = false }) => (
  <svg {...base(size)} fill={filled ? 'currentColor' : 'none'}>
    <path d="M12 20s-7-4.3-7-9.3A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7 3.7c0 5-7 9.3-7 9.3Z" />
  </svg>
)

export const Arrow = ({ size = 18 }) => (
  <svg {...base(size)}>
    <path d="M19 12H5" />
    <path d="m11 6-6 6 6 6" />
  </svg>
)

export const Phone = ({ size = 18 }) => (
  <svg {...base(size)}>
    <path d="M5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 5.7 2 2 0 0 1 5 3.5Z" />
  </svg>
)

export const Star = ({ size = 16 }) => (
  <svg {...base(size)} fill="currentColor" stroke="none">
    <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.9L12 3.5Z" />
  </svg>
)

export const Check = ({ size = 18 }) => (
  <svg {...base(size)}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
)

export const Close = ({ size = 20 }) => (
  <svg {...base(size)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const Chevron = ({ size = 20, dir = 'left' }) => (
  <svg {...base(size)} style={{ transform: dir === 'right' ? 'rotate(180deg)' : 'none' }}>
    <path d="m14.5 5-7 7 7 7" />
  </svg>
)

export const Search = ({ size = 20 }) => (
  <svg {...base(size)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
)

export const Play = ({ size = 18 }) => (
  <svg {...base(size)} fill="currentColor" stroke="none">
    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
  </svg>
)

export const Shield = ({ size = 22 }) => (
  <svg {...base(size)}>
    <path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)

export const Cube = ({ size = 22 }) => (
  <svg {...base(size)}>
    <path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" />
    <path d="M4 7.5 12 12l8-4.5M12 12v9" />
  </svg>
)

export const User = ({ size = 22 }) => (
  <svg {...base(size)}>
    <circle cx="12" cy="8.5" r="3.6" />
    <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" />
  </svg>
)

export const Tag = ({ size = 22 }) => (
  <svg {...base(size)}>
    <path d="M20 12.5 12.5 20a2 2 0 0 1-2.8 0L4 14.3V4h10.3l5.7 5.7a2 2 0 0 1 0 2.8Z" />
    <circle cx="8.5" cy="8.5" r="1.3" />
  </svg>
)

export const Home = ({ size = 22 }) => (
  <svg {...base(size)}>
    <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-9.5Z" />
  </svg>
)

export const Mail = ({ size = 18 }) => (
  <svg {...base(size)}>
    <rect x="3" y="5.5" width="18" height="13" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
)

export const WhatsApp = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3.2a8.8 8.8 0 0 0-7.5 13.4L3.4 20.8l4.3-1.1A8.8 8.8 0 1 0 12 3.2Z" />
    <path d="M9.2 8.1c-.4 0-.8.3-1 .7-.3.5-.4 1.2 0 2 .5 1.1 1.5 2.3 2.8 3 1 .5 1.7.6 2.2.4.4-.2.7-.6.8-1 .1-.3 0-.4-.2-.5l-1.4-.6c-.2-.1-.4 0-.5.1l-.4.5c-.1.1-.3.2-.5.1-.7-.3-1.4-.9-1.8-1.6-.1-.2 0-.3.1-.4l.3-.3c.1-.2.1-.3 0-.5l-.5-1.1c-.1-.3-.3-.3-.4-.3Z" />
  </svg>
)
