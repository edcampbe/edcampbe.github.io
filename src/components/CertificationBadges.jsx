const badges = [
  {
    label: "Azure",
    title: "Microsoft Certified: Azure Fundamentals",
    rim: "#88ecff",
    shade: "#235ce0",
    shape: "M32 3 57 17 57 47 32 61 7 47 7 17Z",
    symbol: (
      <path
        fill="white"
        d="M17 44 27 18H37L47 44H38L35 39H26L31 33H37L32 22 25 44Z"
      />
    ),
  },
  {
    label: "AWS",
    title: "AWS Certified Cloud Practitioner",
    rim: "#ffe89c",
    shade: "#c4620d",
    shape:
      "M32 2 42 10 55 10 55 23 63 32 55 41 55 54 42 54 32 62 22 54 9 54 9 41 1 32 9 23 9 10 22 10Z",
    symbol: (
      <g fill="white">
        <path d="M22 36a6 6 0 0 1 0-12 10 10 0 0 1 19 1 6 6 0 0 1 1 11Z" />
        <path
          d="M19 40Q32 49 45 40"
          stroke="white"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    ),
  },
  {
    label: "Sec+",
    title: "CompTIA Security+",
    rim: "#ffb3bf",
    shade: "#bd2147",
    shape: "M32 3 58 12 55 36Q52 50 32 62 12 50 9 36L6 12Z",
    symbol: <path d="M29 19H35V28H44V34H35V43H29V34H20V28H29Z" fill="white" />,
  },
];

export default function CertificationBadges() {
  return (
    <div className="card badge-case">
      <div className="badges">
        {badges.map(({ label, title, rim, shade, shape, symbol }, i) => (
          <figure key={label} title={title}>
            <svg viewBox="0 0 64 64" role="img" aria-label={title}>
              <defs>
                <linearGradient id={`gem${i}`} x2="0.35" y2="1">
                  <stop stopColor="#fff" />
                  <stop offset=".32" stopColor={rim} />
                  <stop offset=".68" stopColor={shade} />
                  <stop offset="1" stopColor={rim} />
                </linearGradient>
              </defs>
              <path
                d={shape}
                fill={`url(#gem${i})`}
                stroke={rim}
                strokeLinejoin="round"
              />
              <path
                d={shape}
                transform="translate(5.76 5.76) scale(.82)"
                fill="#101b32"
                stroke="#17243d"
              />
              <path
                d={shape}
                transform="translate(8 8) scale(.75)"
                fill={shade}
                fillOpacity=".64"
                stroke={rim}
                strokeWidth="2"
              />
              {symbol}
              <path d="M14 21 32 11 46 18 19 31Z" fill="white" opacity=".15" />
            </svg>
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
      <p className="section-label">Certifications</p>
    </div>
  );
}
