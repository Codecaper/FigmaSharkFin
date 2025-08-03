export const APP_CONSTANTS = {
  // Minimum email count to display (for appearance of activity)
  MIN_EMAIL_DISPLAY_COUNT: 8,
  
  // Toast configuration
  TOAST_POSITION: "top-right" as const,
  TOAST_STYLES: {
    background: 'white',
    border: '1px solid var(--metal-gold)',
    color: '#000000', // Explicit black text for maximum readability
    fontSize: '14px',
    fontWeight: '400',
  }
} as const;