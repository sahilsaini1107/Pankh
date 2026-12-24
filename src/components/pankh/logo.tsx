/** The feather mark from Brand/feather-logo-v2, simplified and in Pankh violet. */
export function Mark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" rx="15" fill="#5035a2" />
      <g transform="translate(32.8 32) scale(13.6 -13.6)">
        <path
          transform="translate(-0.76 0.34) rotate(-88)"
          fill="#8b73d6"
          d="M0 .02C.555.103.74.516.74.946.74 1.41.459 1.72 0 1.72-.459 1.72-.74 1.41-.74.946-.74.516-.555.103 0 .02Z"
        />
        <g transform="translate(-0.76 0.34) rotate(-66)">
          <path
            fill="#59c790"
            stroke="#5035a2"
            strokeWidth=".09"
            d="M0 .02C.578.097.77.486.77.891.77 1.328.477 1.62 0 1.62-.477 1.62-.77 1.328-.77.891-.77.486-.578.097 0 .02Z"
          />
          <path
            fill="#5035a2"
            d="M-.039.548A.05.05 0 0 1 .039.548L.273.831A.354.354 0 1 1-.273.831Z"
          />
        </g>
        <path
          transform="translate(-1.15 -1.68) rotate(-9.24)"
          fill="#fff"
          stroke="#5035a2"
          strokeWidth=".09"
          d="M-.17.1C-.17.75-.17.8-.153.9-.264 1.25-.33 1.7-.33 2.15-.33 2.75-.182 3.3 0 3.43.182 3.3.33 2.75.33 2.15.33 1.7.264 1.25.153.9.17.8.17.75.17.1A.17.17 0 0 0-.17.1Z"
        />
      </g>
    </svg>
  );
}
