interface SectionProps {
  height?: string
  align?: string
  justify?: string
  gap?: string
  children: React.ReactNode
}

export default function Section({ height = '100vh', align = 'center', justify = 'flex-start', gap, children }: SectionProps) {
  return (
    <section
      style={{
        height,
        display: 'flex',
        alignItems: align,
        justifyContent: justify,
        gap,
        padding: '0 24px',
      }}
    >
      {children}
    </section>
  )
}
