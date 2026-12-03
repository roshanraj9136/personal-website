import type { SVGProps } from 'react'

type IconName =
  | 'arrow'
  | 'down'
  | 'github'
  | 'mail'
  | 'code'
  | 'check'
  | 'copy'
  | 'location'
  | 'menu'
  | 'close'
  | 'branch'
  | 'terminal'
const paths: Record<IconName, React.ReactNode> = {
  arrow: <path d="M5 19 19 5M5 5h14v14" />,
  down: <path d="M12 4v16m-6-6 6 6 6-6" />,
  github: (
    <path d="M9 19c-4.3 1.3-4.3-2-6-2.5M15 22v-3.9c0-1.1-.1-1.6-.6-2.2 3.2-.4 6.6-1.6 6.6-7.1A5.5 5.5 0 0 0 19.5 5c.2-.9.2-2.4-.2-3.5 0 0-1.2-.4-4 1.5a14 14 0 0 0-7 0C5.5 1.1 4.3 1.5 4.3 1.5A7 7 0 0 0 4.5 5 5.5 5.5 0 0 0 3 8.8c0 5.5 3.4 6.7 6.6 7.1-.4.4-.6 1.1-.6 2.2V22" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" />,
  check: <path d="m5 12 4 4L19 6" />,
  copy: (
    <>
      <rect x="8" y="8" width="12" height="13" rx="2" />
      <path d="M16 8V3H3v13h5" />
    </>
  ),
  location: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 17h16" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  branch: (
    <>
      <circle cx="6" cy="5" r="2" />
      <circle cx="18" cy="6" r="2" />
      <circle cx="6" cy="20" r="2" />
      <path d="M6 7v11m12-10a9 9 0 0 1-9 9H6" />
    </>
  ),
  terminal: <path d="m5 6 6 6-6 6m8 0h6" />,
}

export function Icon({
  name,
  ...props
}: SVGProps<SVGSVGElement> & { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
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
