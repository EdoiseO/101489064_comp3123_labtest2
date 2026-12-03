// Original vector landscape. Weather and daylight change its sky and sun.
export default function Landscape({ night, wet, cloudy }) {
  return (
    <svg
      className="landscape"
      viewBox="0 0 500 268"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="land-frame">
          <path d="M0 0h500v268H0z" />
        </clipPath>
      </defs>
      <g clipPath="url(#land-frame)">
        <g fill="none" stroke="var(--sky-line)" opacity=".36" strokeWidth=".8">
          {[54, 67, 82, 99, 119, 142].map((r) => (
            <circle key={r} cx="343" cy="91" r={r} />
          ))}
        </g>
        {night ? (
          <g fill="var(--sun)">
            <path d="M359 56a37 37 0 1 0 23 60 39 39 0 0 1-23-60Z" />
            {[
              [158, 45],
              [224, 25],
              [288, 61],
              [422, 49],
              [470, 87],
              [199, 93],
              [390, 26],
            ].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="1.8" />
            ))}
          </g>
        ) : (
          <circle
            cx="343"
            cy="91"
            r="40"
            fill="var(--sun)"
            opacity={cloudy ? 0.8 : 1}
          />
        )}
        {cloudy && (
          <g fill="var(--cloud)" opacity=".85">
            <path d="M274 104h114a18 18 0 0 0-23-10 23 23 0 0 0-43-6 16 16 0 0 0-23 8c-10-3-19 0-25 8Z" />
            <path d="M163 68h60a10 10 0 0 0-14-5c-5-14-24-14-31-3-6-1-12 2-15 8Z" />
          </g>
        )}
        <path
          fill="var(--hill1)"
          d="M-10 238Q40 190 104 196Q151 196 205 159Q244 132 293 144Q340 157 379 122Q419 88 455 105Q481 112 515 84V272H-10Z"
        />
        <path
          fill="var(--hill2)"
          d="M-10 252Q50 199 101 217Q153 231 199 201Q249 170 284 189Q322 206 369 176Q429 136 509 146V272H-10Z"
        />
        <path
          fill="var(--hill3)"
          d="M-10 261Q68 239 112 245Q177 256 216 233Q281 200 334 219Q372 233 421 205Q463 181 510 187V272H-10Z"
        />
        <g fill="none" stroke="var(--sky-line)" strokeWidth="1" opacity=".37">
          <path d="M57 215q53-23 89-25t68-27 64-11m46-1q40-3 68-28t64-15M127 220q48 6 84-16t70-12m57 7q46-5 80-28t76-19M206 243q68-30 115-17t108-16 71-17" />
          <path d="M177 209q31-9 54-27t47-17m75 14q30-7 60-28t75-28" />
        </g>
        {wet && (
          <g stroke="var(--sky-line)" opacity=".6">
            {[229, 252, 279, 304, 333, 356, 383, 410, 436].map((x, i) => (
              <path
                key={x}
                d={'M' + x + ' ' + (112 + (i % 3) * 8) + 'l-5 10'}
              />
            ))}
          </g>
        )}
      </g>
    </svg>
  )
}
