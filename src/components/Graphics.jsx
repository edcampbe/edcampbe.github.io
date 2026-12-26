export function Icon({ name = "arrow", up = false }) {
  return (
    <svg aria-hidden="true" className={up ? "up" : undefined}>
      <use href={"#" + name} />
    </svg>
  );
}
export function Logo() {
  return (
    <a href="/" className="logo" aria-label="Edward Campbell, home">
      <Icon name="ec" />
    </a>
  );
}
export function Symbols() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="0"
      height="0"
      className="symbols"
      aria-hidden="true"
    >
      <defs>
        <filter id="cool" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.19 0.52 0 0 0  0.6 0.84 0 0 0  0.44 0 1 0 0  0 0 0 1 0"
          />
        </filter>
        <symbol id="arrow" viewBox="0 0 24 24">
          <path
            d="M4 12h16m-7-7 7 7-7 7"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.8"
          />
        </symbol>
        <symbol id="gh" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M12 1a11 11 0 0 0-3.5 21.43c.55.1.75-.24.75-.53v-2c-3.06.67-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.99 1.68 2.59 1.2 3.22.92.1-.71.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.42-2.18 1.13-2.95-.12-.28-.49-1.4.1-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.23 2.63.11 2.91.71.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.16-5.02 5.44.4.34.75 1 .75 2.04v2.96c0 .3.2.64.76.53A11 11 0 0 0 12 1Z"
          />
        </symbol>
        <symbol id="ec" viewBox="0 0 76 34">
          <path
            fill="currentColor"
            d="M10 2h31l-5 6H5zm-5 12h29l-5 6H0zm-4 12h28l-5 6H0zm46-24h29l-5 6H49l-12 18h25l-5 6H25z"
          />
        </symbol>
      </defs>
    </svg>
  );
}
export function Wordmark() {
  return (
    <svg
      viewBox="0 0 960 224"
      aria-hidden="true"
      stroke="#dbedff"
      strokeWidth="10"
      strokeLinecap="square"
      fill="none"
      strokeLinejoin="round"
    >
      <path transform="translate(0 2)" d="M98 5H6V95H98 M6 50H91" />
      <path
        transform="translate(116 2)"
        d="M6 5H66Q104 5 104 42V58Q104 95 66 95H6Z"
      />
      <path
        transform="translate(244 2)"
        d="M5 5 37 95H43L76 7H78L111 95H117L149 5"
      />
      <path transform="translate(416 2)" d="M6 95 57 5H63L114 95 M23 66H97" />
      <path
        transform="translate(554 2)"
        d="M6 95V5H76Q102 5 102 30Q102 56 76 56H6 M65 56 104 95"
      />
      <path
        transform="translate(680 2)"
        d="M6 5H66Q104 5 104 42V58Q104 95 66 95H6Z"
      />
      <path
        transform="translate(0 121)"
        d="M103 29Q99 5 71 5H39Q6 5 6 39V61Q6 95 39 95H71Q99 95 104 71"
      />
      <path transform="translate(123 121)" d="M6 95 57 5H63L114 95 M23 66H97" />
      <path transform="translate(256 121)" d="M6 95V5H11L66 78 121 5H126V95" />
      <path
        transform="translate(401 121)"
        d="M6 95V5H73Q102 5 102 32Q102 60 73 60H6"
      />
      <path
        transform="translate(522 121)"
        d="M6 5H78Q101 5 101 27Q101 49 78 49H6 M78 49Q105 49 105 72Q105 95 78 95H6V5"
      />
      <path transform="translate(646 121)" d="M98 5H6V95H98 M6 50H91" />
      <path transform="translate(757 121)" d="M6 5V95H91" />
      <path transform="translate(864 121)" d="M6 5V95H91" />
    </svg>
  );
}
const illustrations = {
  10: (
    <g strokeLinejoin="round">
      <circle cx="37" cy="37" r="29" fill="#458ada33" />
      <path fill="#68c6ff55" d="M10 19Q37 25 64 19L60 25Q37 30 14 25Z" />
      <path d="M16 34H58M37 27V34M24 27L20 58H25L29 28M50 27L54 58H49L45 28" />
      <path d="M29 46L35 52L45 41" strokeWidth="3" />
    </g>
  ),
  11: (
    <g strokeLinejoin="round">
      <path fill="#458ada33" d="M6 19L26 11L48 19L68 11V57L48 65L26 57L6 65Z" />
      <path d="M26 11V57M48 19V65" />
      <path strokeDasharray="3 3" d="M15 50L34 30L48 41L59 25" />
      <g fill="#458ada">
        <circle cx="15" cy="50" r="4" />
        <circle cx="34" cy="30" r="4" />
        <circle cx="48" cy="41" r="7" />
        <circle cx="59" cy="25" r="4" />
      </g>
      <circle cx="48" cy="41" r="2" fill="#a3dfff" />
    </g>
  ),
  4: (
    <g>
      <path d="M36 8 65 24 36 40 7 24Z M7 24V53L36 69 65 53V24M36 40V69 M7 53 36 37 65 53 M36 8V37" />
      <path
        fill="#68c6ff55"
        d="M36 18 55 29 55 48 36 58 17 48 17 29Z M17 29 36 40 55 29"
      />
    </g>
  ),
  9: (
    <g>
      <path d="M11 17H33Q42 17 42 26V49Q42 58 51 58H62 M11 17V58 M11 38H62" />
      <g fill="#458ada">
        <circle cx="11" cy="17" r="6" />
        <circle cx="11" cy="58" r="6" />
        <circle cx="62" cy="38" r="6" />
        <circle cx="62" cy="58" r="6" />
      </g>
    </g>
  ),
  3: (
    <g>
      <path d="M9 58 26 30 37 46 62 10 M9 66H65 M52 10H62V21 M12 15H27 M19 8V22" />
    </g>
  ),
};
export function DemoArt({ id }) {
  return (
    <svg
      viewBox="0 0 74 76"
      fill="none"
      aria-hidden="true"
      stroke="#a3dfff"
      strokeWidth="1.7"
    >
      {illustrations[id]}
    </svg>
  );
}
