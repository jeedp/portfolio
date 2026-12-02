import { BrandIcon } from './BrandIcon'

/** A technology: its real logo and its name, the same everywhere on the site. */
export function TechBadge({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' }) {
  return (
    <span className={`inline-flex items-center text-ink ${size === 'sm' ? 'gap-1.5 text-[13.5px]' : 'gap-2 text-sm'}`}>
      <BrandIcon name={name} className={size === 'sm' ? 'size-3.5' : 'size-4'} />
      {name}
    </span>
  )
}
