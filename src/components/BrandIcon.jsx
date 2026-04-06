function BrandIcon({ name, className = 'h-6 w-6' }) {
  const commonProps = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  const icons = {
    pencil: (
      <svg {...commonProps}>
        <path d="M4 20l4.2-1 8.7-8.7a2.2 2.2 0 0 0-3.1-3.1L5.1 16 4 20z" />
        <path d="M12.8 7.2l4 4" />
      </svg>
    ),
    layout: (
      <svg {...commonProps}>
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M9 4v16" />
        <path d="M9 10h12" />
      </svg>
    ),
    refresh: (
      <svg {...commonProps}>
        <path d="M20 6v5h-5" />
        <path d="M20 11a8 8 0 1 1-2.3-5.7L20 6" />
      </svg>
    ),
    tool: (
      <svg {...commonProps}>
        <path d="M14 6l4 4" />
        <path d="M5 19l6-6" />
        <path d="M13.5 4.5a3.5 3.5 0 0 0-2.3 5.9l-6.7 6.7v2.4h2.4l6.7-6.7a3.5 3.5 0 0 0 4.8-4.8L16 10l-2-2 1.5-3.5z" />
      </svg>
    ),
    phone: (
      <svg {...commonProps}>
        <path d="M22 16.9v2.3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 8.2 15.8 19.8 19.8 0 0 1 2.8 4.2 2 2 0 0 1 4.8 2h2.4a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.8L7.3 10a16 16 0 0 0 6.7 6.7l1.7-1.7a2 2 0 0 1 1.8-.6l2.8.4a2 2 0 0 1 1.7 2.1z" />
      </svg>
    ),
    mail: (
      <svg {...commonProps}>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M4 7l8 6 8-6" />
      </svg>
    ),
    pin: (
      <svg {...commonProps}>
        <path d="M12 21s6-5.2 6-10.8A6 6 0 0 0 6 10.2C6 15.8 12 21 12 21z" />
        <circle cx="12" cy="10" r="2.3" />
      </svg>
    ),
    shield: (
      <svg {...commonProps}>
        <path d="M12 3l7 3.2v5.1c0 4.6-2.9 8.7-7 10-4.1-1.3-7-5.4-7-10V6.2L12 3z" />
      </svg>
    ),
    measure: (
      <svg {...commonProps}>
        <path d="M3 8.5L8.5 3 21 15.5 15.5 21 3 8.5z" />
        <path d="M10.5 5.5L8 8" />
        <path d="M13.5 8.5L11 11" />
        <path d="M16.5 11.5L14 14" />
      </svg>
    ),
    craft: (
      <svg {...commonProps}>
        <path d="M12 3l7 4v10l-7 4-7-4V7l7-4z" />
        <path d="M12 7v10" />
        <path d="M8.5 9l7 4" />
      </svg>
    ),
    heart: (
      <svg {...commonProps}>
        <path d="M12 20.5s-7-4.7-9-9.1C1.6 8.2 3.2 5 6.6 5c2.2 0 3.6 1.2 4.4 2.5C11.8 6.2 13.2 5 15.4 5c3.4 0 5 3.2 3.6 6.4-2 4.4-9 9.1-9 9.1z" />
      </svg>
    ),
    users: (
      <svg {...commonProps}>
        <path d="M16 19v-1.2a3.8 3.8 0 0 0-3.8-3.8H8.8A3.8 3.8 0 0 0 5 17.8V19" />
        <circle cx="10.5" cy="8" r="3" />
        <path d="M19 19v-1a3.1 3.1 0 0 0-2.5-3" />
        <path d="M14.5 5.2a3 3 0 0 1 0 5.6" />
      </svg>
    ),
    star: (
      <svg {...commonProps}>
        <path d="M12 3l2.7 5.6 6.3.9-4.5 4.4 1.1 6.2L12 17.2 6.4 20.1l1.1-6.2L3 9.5l6.3-.9L12 3z" />
      </svg>
    ),
  }

  return icons[name] ?? icons.star
}

export default BrandIcon
