interface PersonaBadgeProps {
  emoji: string
  persona: string
  color: string
  size?: 'sm' | 'md'
}

export default function PersonaBadge({
  emoji,
  persona,
  color,
  size = 'sm',
}: PersonaBadgeProps) {
  const padding = size === 'sm' ? 'py-0.5 px-2' : 'py-1 px-3'
  const font = size === 'sm' ? 'text-xs' : 'text-sm'
  const gap = size === 'sm' ? 'gap-1' : 'gap-1.5'
  const emojiSize = size === 'sm' ? '14px' : '18px'

  return (
    <span
      className={`inline-flex items-center ${gap} ${padding} rounded-full font-medium ${font} border`}
      style={{
        background: `${color}22`,
        borderColor: `${color}66`,
        color: color,
        boxShadow: `0 0 12px ${color}33`,
      }}
    >
      <span style={{ fontSize: emojiSize, lineHeight: 1 }}>{emoji}</span>
      <span>{persona}</span>
    </span>
  )
}
