import type { ComponentPropsWithoutRef } from 'react'

type ActionLinkProps = ComponentPropsWithoutRef<'a'> & {
  variant?: 'primary' | 'secondary'
}

export default function ActionLink({ href, children, variant = 'primary', download, target, ...props }: ActionLinkProps) {
  const className = `action-link action-link--${variant}`

  return (
    <a
      {...props}
      className={className}
      href={href}
      download={download}
      target={target}
      rel={target === '_blank' ? 'noreferrer' : props.rel}
    >
      {children}
    </a>
  )
}
