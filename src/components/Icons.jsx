// ============================================================
//  Icons.jsx — Professional crisp SVG icon set
//  Usage: <Icons.WhatsApp size={20} color="#fff" />
// ============================================================
import React from "react";

const icon = (path, viewBox = "0 0 24 24") =>
  ({ size = 20, color = "currentColor", style, className }) =>
    (
      <svg
        width={size}
        height={size}
        viewBox={viewBox}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={style}
        className={className}
        aria-hidden="true"
      >
        {path(color)}
      </svg>
    );

// ── Navigation ──
export const Home = icon((c) => (
  <>
    <path d="M3 12L12 3l9 9" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 21V12h6v9" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 10v11h14V10" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </>
));

export const Menu = icon((c) => (
  <>
    <circle cx="12" cy="12" r="9" stroke={c} strokeWidth="2"/>
    <path d="M8 10c.5-2 2-3 4-3s3.5 1 4 3" stroke={c} strokeWidth="2" strokeLinecap="round"/>
    <path d="M8 14h8" stroke={c} strokeWidth="2" strokeLinecap="round"/>
    <path d="M10 17h4" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

export const Cart = icon((c) => (
  <>
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 6h18" stroke={c} strokeWidth="2" strokeLinecap="round"/>
    <path d="M16 10a4 4 0 01-8 0" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

export const Status = icon((c) => (
  <>
    <circle cx="12" cy="12" r="9" stroke={c} strokeWidth="2"/>
    <path d="M12 7v5l3 3" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </>
));

export const Account = icon((c) => (
  <>
    <circle cx="12" cy="8" r="4" stroke={c} strokeWidth="2"/>
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

// ── Action Icons ──
export const WhatsApp = ({ size = 20, color = "currentColor", style, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={style}
    className={className}
    aria-hidden="true"
  >
    <defs>
      <mask id="wa-cutout">
        <rect width="24" height="24" fill="#fff" />
        <path
          d="M17.47 14.84c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.6.13-.18.26-.68.88-.83 1.06-.15.18-.3.2-.57.07a7.17 7.17 0 01-2.11-1.3 7.9 7.9 0 01-1.46-1.82c-.15-.27-.02-.41.12-.55.12-.12.27-.32.4-.47.14-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.46-.83-2-.22-.52-.44-.45-.6-.46h-.52c-.18 0-.47.07-.71.34-.25.27-.94.92-.94 2.24s.96 2.6 1.1 2.78c.13.18 1.9 2.9 4.6 4.06.64.28 1.14.44 1.53.56.64.2 1.23.17 1.69.1.52-.08 1.6-.65 1.83-1.28.22-.62.22-1.16.15-1.27-.07-.11-.25-.18-.52-.3z"
          fill="#000"
        />
      </mask>
    </defs>
    <path
      d="M20.52 3.48A11.93 11.93 0 0012 0C5.37 0 0 5.37 0 12a11.9 11.9 0 001.6 6L0 24l6.3-1.65A11.94 11.94 0 0012 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.21-3.48-8.52z"
      fill={color}
      mask="url(#wa-cutout)"
    />
  </svg>
);

export const Phone = icon((c) => (
  <path
    d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C9.6 21 3 14.4 3 6c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"
    fill={c}
  />
));

export const Search = icon((c) => (
  <>
    <circle cx="11" cy="11" r="7" stroke={c} strokeWidth="2"/>
    <path d="M20 20l-3.5-3.5" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
  </>
));

export const ChevronRight = icon((c) => (
  <path d="M9 18l6-6-6-6" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
));

export const Check = icon((c) => (
  <path d="M20 6L9 17l-5-5" stroke={c} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
));

export const X = icon((c) => (
  <path d="M18 6L6 18M6 6l12 12" stroke={c} strokeWidth="2" strokeLinecap="round"/>
));

export const Star = icon((c) => (
  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill={c}/>
));

export const TakeAway = icon((c) => (
  <>
    <rect x="4" y="8" width="16" height="13" rx="2" stroke={c} strokeWidth="2"/>
    <path d="M8 8V6a4 4 0 018 0v2" stroke={c} strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 12v4M10 14h4" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

export const Delivery = icon((c) => (
  <>
    <circle cx="6" cy="19" r="2" stroke={c} strokeWidth="2"/>
    <circle cx="18" cy="19" r="2" stroke={c} strokeWidth="2"/>
    <path d="M4 19H2V7l5-3h9l4 5v10h-2" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 19h8" stroke={c} strokeWidth="2"/>
    <path d="M16 9h4" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

export const Online = icon((c) => (
  <>
    <rect x="2" y="5" width="20" height="14" rx="2" stroke={c} strokeWidth="2"/>
    <path d="M2 10h20" stroke={c} strokeWidth="2"/>
    <path d="M6 15h3M13 15h5" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

export const Cash = icon((c) => (
  <>
    <rect x="2" y="6" width="20" height="12" rx="2" stroke={c} strokeWidth="2"/>
    <circle cx="12" cy="12" r="3" stroke={c} strokeWidth="2"/>
    <path d="M6 9v.01M18 9v.01M6 15v.01M18 15v.01" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

export const Bell = icon((c) => (
  <>
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13.73 21a2 2 0 01-3.46 0" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

export const Stock = icon((c) => (
  <>
    <path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" stroke={c} strokeWidth="2"/>
    <path d="M16 3H8a1 1 0 00-1 1v3h10V4a1 1 0 00-1-1z" stroke={c} strokeWidth="2"/>
    <path d="M8 12h8M8 16h5" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

export const Filter = icon((c) => (
  <>
    <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </>
));

export const Info = icon((c) => (
  <>
    <circle cx="12" cy="12" r="10" stroke={c} strokeWidth="2"/>
    <path d="M12 16v-4M12 8h.01" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

export const Flame = icon((c) => (
  <path d="M12 2c-1 3-4 5-4 9a4 4 0 008 0 7 7 0 00-4-9zM8 14c0-2 1.5-3 2-5 1 2 4 3 4 5a4 4 0 01-6 0z" fill={c}/>
));

export const UPI = icon((c) => (
  <>
    <rect x="3" y="4" width="18" height="16" rx="2" stroke={c} strokeWidth="2"/>
    <path d="M7 12l3 3 7-7" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </>
));

export const Trash = icon((c) => (
  <>
    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10 11v6M14 11v6" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

export const Plus = icon((c) => (
  <path d="M12 5v14M5 12h14" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
));

export const Minus = icon((c) => (
  <path d="M5 12h14" stroke={c} strokeWidth="2.5" strokeLinecap="round"/>
));

export const Package = icon((c) => (
  <>
    <path d="M12 2L2 7l10 5 10-5-10-5z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </>
));

export const AlertTriangle = icon((c) => (
  <>
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 9v4M12 17h.01" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

export const CheckCircle = icon((c) => (
  <>
    <circle cx="12" cy="12" r="10" stroke={c} strokeWidth="2"/>
    <path d="M8 12l3 3 5-5" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </>
));

export const Offers = icon((c) => (
  <>
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="7" cy="7" r="1.5" fill={c}/>
  </>
));

export const Lightning = icon((c) => (
  <path d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z" fill={c}/>
));

export const Arrow = icon((c) => (
  <path d="M5 12h14M12 5l7 7-7 7" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
));

export const Sun = icon((c) => (
  <>
    <circle cx="12" cy="12" r="4" stroke={c} strokeWidth="2"/>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke={c} strokeWidth="2" strokeLinecap="round"/>
  </>
));

export const Moon = icon((c) => (
  <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
));
