import type { SocialLink } from '../types/portfolio'

type SocialLinksProps = { links: SocialLink[] }

export default function SocialLinks({ links }: SocialLinksProps) {
  return (
    <ul className="social-links">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noreferrer' : undefined}
          >
            {link.label}
            {link.external && <span aria-hidden="true">?</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}
