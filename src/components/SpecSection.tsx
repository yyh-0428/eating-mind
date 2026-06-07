import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface Feature {
  title: string
  desc: string
}

interface SpecSectionProps {
  title: string
  subtitle: string
  tag: string
  features: Feature[]
  image?: string
  reverse?: boolean
}

export default function SpecSection({ title, subtitle, tag, features, image, reverse }: SpecSectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <div
      ref={ref}
      style={{
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '120px 48px',
        display: 'grid',
        gridTemplateColumns: reverse ? '1fr 1fr' : '1fr 1fr',
        gap: '80px',
        alignItems: 'center',
      }}
    >
      {/* Left: Text Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          order: reverse ? 2 : 1,
        }}
      >
        <p
          style={{
            fontFamily: 'SF Pro Display, -apple-system, sans-serif',
            fontSize: '14px',
            fontWeight: 600,
            lineHeight: '1.29',
            letterSpacing: '-0.224px',
            color: '#0066cc',
            marginBottom: '16px',
          }}
        >
          {tag}
        </p>
        <h2
          style={{
            fontFamily: 'SF Pro Display, -apple-system, sans-serif',
            fontSize: 'clamp(34px, 4vw, 56px)',
            fontWeight: 600,
            lineHeight: '1.07',
            letterSpacing: '-0.28px',
            color: '#ffffff',
            marginBottom: '16px',
          }}
        >
          {title}
        </h2>
        <p
          style={{
            fontFamily: 'SF Pro Display, -apple-system, sans-serif',
            fontSize: 'clamp(21px, 2vw, 28px)',
            fontWeight: 400,
            lineHeight: '1.14',
            letterSpacing: '0.196px',
            color: '#7a7a7a',
            marginBottom: '48px',
          }}
        >
          {subtitle}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
            >
              <h3
                style={{
                  fontFamily: 'SF Pro Text, -apple-system, sans-serif',
                  fontSize: '17px',
                  fontWeight: 600,
                  lineHeight: '1.24',
                  letterSpacing: '-0.374px',
                  color: '#ffffff',
                  marginBottom: '8px',
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  fontFamily: 'SF Pro Text, -apple-system, sans-serif',
                  fontSize: '17px',
                  fontWeight: 400,
                  lineHeight: '1.47',
                  letterSpacing: '-0.374px',
                  color: '#cccccc',
                }}
              >
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Right: Image or Visual */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          order: reverse ? 1 : 2,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {image ? (
          <div style={{ position: 'relative', width: '100%', maxWidth: '480px' }}>
            <img
              src={image}
              alt={title}
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: '24px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
              }}
            />
          </div>
        ) : (
          <FeatureVisual tag={tag} />
        )}
      </motion.div>
    </div>
  )
}

function FeatureVisual({ tag }: { tag: string }) {
  return (
    <div style={{ position: 'relative', width: 'clamp(280px, 30vw, 400px)', height: 'clamp(280px, 30vw, 400px)' }}>
      {/* Glowing orb background */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          position: 'absolute',
          inset: '10%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,102,204,0.4) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      
      {/* Center icon */}
      <div
        style={{
          position: 'absolute',
          inset: '30%',
          borderRadius: '50%',
          border: '1px solid rgba(0,102,204,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            inset: '-10px',
            borderRadius: '50%',
            borderTop: '2px solid rgba(0,102,204,0.5)',
            borderRight: '2px solid rgba(0,102,204,0.2)',
          }}
        />
        
        {/* Tag label */}
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'rgba(0,102,204,0.15)',
            border: '1px solid rgba(0,102,204,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              color: '#ffffff',
              fontSize: '24px',
            }}
          >
            {getIcon(tag)}
          </span>
        </div>
      </div>

      {/* Orbiting dots */}
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={i}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: 'linear',
            delay: -i * 2,
          }}
          style={{
            position: 'absolute',
            inset: '-5%',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: `rgba(0,102,204,${0.3 + i * 0.1})`,
              transform: `rotate(${i * 72}deg) translateX(${(100 + i * 15)}%)`,
            }}
          />
        </motion.div>
      ))}
    </div>
  )
}

function getIcon(tag: string): string {
  switch (tag) {
    case '五感融合': return '👁️'
    case '意图预判': return '⚡'
    case '数字记忆器官': return '🧠'
    case '共创模式': return '✨'
    default: return '◆'
  }
}
