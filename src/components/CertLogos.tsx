import type { CertLogoId } from '../data/portfolioData';

export function CertLogo({ id }: { id: CertLogoId }) {
  switch (id) {
    case 'cysa':
      return (
        <div className="cert-logo cert-logo-cysa" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <path
              d="M24 5L9 11v12.5c0 9.6 6.4 17.6 15 19.8 8.6-2.2 15-10.2 15-19.8V11L24 5Z"
              fill="#E2231A"
            />
            <path
              d="M24 9.2L13 13.6v9.9c0 7.4 4.7 13.6 11 15.6 6.3-2 11-8.2 11-15.6v-9.9L24 9.2Z"
              fill="#B8160E"
            />
            <text
              x="24"
              y="26.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9.5"
              fontWeight="800"
              fontFamily="Space Grotesk, Inter, sans-serif"
              letterSpacing="-0.02em"
            >
              CySA+
            </text>
          </svg>
        </div>
      );

    case 'thm':
      return (
        <div className="cert-logo cert-logo-thm" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="12" fill="#1C2538" />
            <path
              d="M34.5 29.5h-20a5.5 5.5 0 0 1-.8-10.9A8.5 8.5 0 0 1 30 16.5a6.5 6.5 0 0 1 4.5 13Z"
              fill="#E11D48"
            />
            <path d="M21 20h6v6h-6z" fill="#FFFFFF" opacity="0.92" />
            <circle cx="24" cy="18.2" r="2.2" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
            <circle cx="24" cy="23" r="1" fill="#1C2538" />
            <path d="M13 35h22" stroke="#88CC14" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'cllmse':
      return (
        <div className="cert-logo cert-logo-cllmse" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <defs>
              <linearGradient id="cllmse-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7C3AED" />
                <stop offset="1" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" rx="12" fill="url(#cllmse-grad)" />
            <circle cx="24" cy="24" r="12" stroke="#FFFFFF" strokeWidth="1.8" strokeOpacity="0.85" />
            <circle cx="24" cy="15" r="2.4" fill="#FFFFFF" />
            <circle cx="16.2" cy="28.5" r="2.4" fill="#FFFFFF" />
            <circle cx="31.8" cy="28.5" r="2.4" fill="#FFFFFF" />
            <path d="M24 17.4v4.2m0 0-5.8 5.2m5.8-5.2 5.8 5.2" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="24" cy="22.8" r="2.1" fill="#0F172A" />
          </svg>
        </div>
      );

    case 'aws':
      return (
        <div className="cert-logo cert-logo-aws" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="12" fill="#232F3E" />
            <text
              x="24"
              y="25"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13.5"
              fontWeight="800"
              fontFamily="Space Grotesk, Inter, sans-serif"
              letterSpacing="-0.03em"
            >
              aws
            </text>
            <path
              d="M12.5 30.5c7 4.6 16.2 4.6 22.8 0"
              stroke="#FF9900"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M32.8 29.1l3.6 1.1-1.3 3.5"
              stroke="#FF9900"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );

    case 'ccna':
      return (
        <div className="cert-logo cert-logo-ccna" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="12" fill="#049FD9" />
            <g stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round">
              <path d="M11 22v5" />
              <path d="M16.2 18v11" />
              <path d="M21.4 13v16" />
              <path d="M26.6 18v11" />
              <path d="M31.8 13v16" />
              <path d="M37 22v5" />
            </g>
            <text
              x="24"
              y="38.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="8.2"
              fontWeight="800"
              fontFamily="Space Grotesk, Inter, sans-serif"
              letterSpacing="0.08em"
            >
              CISCO
            </text>
          </svg>
        </div>
      );

    case 'mtcna':
      return (
        <div className="cert-logo cert-logo-mtcna" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="12" fill="#1F2937" />
            <path
              d="M11 31V17l6.2 6.8L23.5 17v14"
              stroke="#FFFFFF"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M28 17h9.5M32.75 17v14"
              stroke="#38BDF8"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle cx="38" cy="31" r="2.2" fill="#EF4444" />
          </svg>
        </div>
      );

    case 'github':
      return (
        <div className="cert-logo cert-logo-github" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="12" fill="#161B22" />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M24 10c-7.73 0-14 6.27-14 14 0 6.18 4.01 11.43 9.57 13.28.7.13.96-.3.96-.67 0-.33-.01-1.21-.02-2.38-3.89.84-4.71-1.88-4.71-1.88-.64-1.62-1.55-2.05-1.55-2.05-1.27-.87.1-.85.1-.85 1.4.1 2.14 1.44 2.14 1.44 1.25 2.13 3.27 1.52 4.07 1.16.13-.9.49-1.52.89-1.87-3.11-.35-6.38-1.55-6.38-6.92 0-1.53.55-2.78 1.44-3.76-.14-.35-.62-1.78.14-3.71 0 0 1.18-.38 3.85 1.44a13.4 13.4 0 0 1 7.01 0c2.67-1.82 3.85-1.44 3.85-1.44.76 1.93.28 3.36.14 3.71.9.98 1.44 2.23 1.44 3.76 0 5.38-3.28 6.56-6.4 6.91.5.43.95 1.29.95 2.6 0 1.88-.02 3.39-.02 3.85 0 .37.25.81.96.67C33.99 35.43 38 30.18 38 24c0-7.73-6.27-14-14-14Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      );
  }
}
