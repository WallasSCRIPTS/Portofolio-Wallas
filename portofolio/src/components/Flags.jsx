/* Bandeiras em SVG (sem emoji — funciona igual em qualquer sistema). */

export default function Flag({ code }) {
  switch (code) {
    case 'br':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" fill="#009b3a" />
          <path d="M12 2.4 21.4 8 12 13.6 2.6 8Z" fill="#fedf00" />
          <circle cx="12" cy="8" r="3.1" fill="#002776" />
          <path d="M9.2 6.9c1.9-.5 4.1-.2 5.6.6" stroke="#fff" strokeWidth="0.9" fill="none" />
        </svg>
      )
    case 'us':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" fill="#fff" />
          {[0, 2.46, 4.92, 7.38, 9.84, 12.3, 14.76].map((y) => (
            <rect key={y} y={y} width="24" height="1.23" fill="#b22234" />
          ))}
          <rect width="10.5" height="8.6" fill="#3c3b6e" />
          {[
            [1.7, 1.5],
            [4.4, 1.5],
            [7.1, 1.5],
            [3, 3.1],
            [5.7, 3.1],
            [1.7, 4.7],
            [4.4, 4.7],
            [7.1, 4.7],
            [3, 6.3],
            [5.7, 6.3],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.55" fill="#fff" />
          ))}
        </svg>
      )
    case 'es':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" fill="#aa151b" />
          <rect y="4" width="24" height="8" fill="#f1bf00" />
        </svg>
      )
    case 'cu':
      return (
        <svg viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" fill="#fff" />
          {[0, 3.2, 6.4, 9.6, 12.8].map((y) => (
            <rect key={y} y={y} width="24" height="3.2" fill="#002a8f" />
          ))}
          <path d="M0 0 10 8 0 16Z" fill="#cb1515" />
          <path
            d="m3.4 5.5.75 1.52 1.68.24-1.22 1.18.29 1.66-1.5-.79-1.5.79.29-1.66L1 7.26l1.68-.24Z"
            fill="#fff"
          />
        </svg>
      )
    default:
      return null
  }
}
