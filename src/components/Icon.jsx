const paths = {
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.6" />
      <path d="m16 16 4.8 4.8" />
    </>
  ),
  pin: (
    <>
      <path d="M19.4 10c0 5.4-7.4 12-7.4 12S4.6 15.4 4.6 10a7.4 7.4 0 0 1 14.8 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14m-5-5 5 5-5 5" />
    </>
  ),
  chevron: <path d="m9 5 7 7-7 7" />,
  x: <path d="m6 6 12 12M18 6 6 18" />,
  wind: (
    <>
      <path d="M2 9h13c4.3 0 4.3-6 1-6-1.5 0-2.4 1-2.4 2.1M2 13h17c4 0 4.2 5.7.5 5.7-1.4 0-2.5-1-2.5-2M4 17h5c3.5 0 3.5 4.8.3 4.8" />
    </>
  ),
  drop: (
    <>
      <path d="M12 2C9.5 6 5 10.8 5 15a7 7 0 0 0 14 0c0-4.2-4.5-9-7-13Z" />
      <path d="M8.5 15.5a3.6 3.6 0 0 0 3.1 3.2" />
    </>
  ),
  gauge: (
    <>
      <path d="M3 17a9.5 9.5 0 1 1 18 0l-2 2H5Z" />
      <path d="m12 14 4.3-5.2M5.5 12l1.7.5M12 5v2M18.5 12l-1.7.5" />
      <circle cx="12" cy="14" r="1" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.7-6 10-6 10 6 10 6-3.7 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  cloud: (
    <path d="M7 18a4.7 4.7 0 1 1-.7-9.3A6.2 6.2 0 0 1 18.1 9a4.5 4.5 0 0 1 .1 9Z" />
  ),
  rain: (
    <>
      <path d="M6.8 14a4 4 0 0 1-.5-8A5.4 5.4 0 0 1 16.5 6a4 4 0 1 1 .7 8" />
      <path d="m8 16-1 3m6-3-1 4m6-4-1 3" />
    </>
  ),
  up: <path d="M12 19V5m-5 5 5-5 5 5" />,
  down: <path d="M12 5v14m-5-5 5 5 5-5" />,
  sunrise: (
    <>
      <path d="M2 18h20M4 21h16M6.4 15a5.7 5.7 0 0 1 11.2 0M12 9V2m-3 3 3-3 3 3M4 10l2 1.5m14-1.5-2 1.5" />
    </>
  ),
  sunset: (
    <>
      <path d="M2 18h20M4 21h16M6.4 15a5.7 5.7 0 0 1 11.2 0M12 2v7m-3-3 3 3 3-3M4 10l2 1.5m14-1.5-2 1.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m16.5 7.5-3 6-6 3 3-6Z" />
    </>
  ),
  retry: (
    <>
      <path d="M20 10a8 8 0 1 0-1 7M20 4v6h-6" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
    </>
  ),
}
export default function Icon({ name, size = 20, ...props }) {
  return (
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
      {...props}
    >
      {paths[name]}
    </svg>
  )
}
