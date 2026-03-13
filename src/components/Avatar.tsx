interface Props {
  src: string
  name: string
  size?: 'sm' | 'md'
}

export default function Avatar({ src, name, size = 'md' }: Props) {
  const sizeClass = size === 'sm' ? 'w-9 h-9 text-sm' : 'w-11 h-11 text-base'
  const initial = name.charAt(0)

  if (!src) {
    return (
      <div
        className={`${sizeClass} rounded-full bg-morandi-blue/15 text-morandi-blue font-semibold flex items-center justify-center shrink-0`}
      >
        {initial}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={name}
      className={`${sizeClass} rounded-full object-cover shrink-0`}
    />
  )
}
