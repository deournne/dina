'use client'

import Link from 'next/link'
import { useApp } from '@/components/app-provider'

type Props = Omit<React.ComponentProps<typeof Link>, 'href'> & {
  href: string
}

export function TransitionLink({ href, onClick, children, ...props }: Props) {
  const { navigate } = useApp()
  const external = /^(https?:|mailto:|tel:|#)/.test(href)

  if (external) {
    const isWeb = href.startsWith('http')
    const anchorProps = props as unknown as React.AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a
        {...anchorProps}
        href={href}
        target={isWeb ? '_blank' : undefined}
        rel={isWeb ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    )
  }

  return (
    <Link
      href={href}
      {...props}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented) return
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        navigate(href)
      }}
    >
      {children}
    </Link>
  )
}
