import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Hero() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <div
      ref={ref}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Hero Image - iPhone 17 Pro */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
        transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          width: '100%',
          maxWidth: '1200px',
          marginBottom: '40px',
          position: 'relative',
        }}
      >
        <img
          src="/images/iphone-17-pro-hero.jpg"
          alt="iPhone 17 Pro"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
          }}
        />
      </motion.div>

      {/* Text Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        style={{
          textAlign: 'center',
          maxWidth: '700px',
          zIndex: 1,
          marginBottom: '40px',
        }}
      >
        <h1
          style={{
            fontFamily: 'SF Pro Display, -apple-system, sans-serif',
            fontSize: 'clamp(34px, 5vw, 56px)',
            fontWeight: 600,
            lineHeight: '1.07',
            letterSpacing: '-0.28px',
            color: '#1d1d1f',
            marginBottom: '16px',
          }}
        >
          EATiNG Mind
        </h1>
        <p
          style={{
            fontFamily: 'SF Pro Display, -apple-system, sans-serif',
            fontSize: 'clamp(21px, 2.5vw, 28px)',
            fontWeight: 400,
            lineHeight: '1.14',
            letterSpacing: '0.196px',
            color: '#333333',
            marginBottom: '32px',
          }}
        >
          基于 iPhone 17 Pro · 它的第二大脑
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            style={{
              background: '#0066cc',
              color: '#ffffff',
              fontFamily: 'SF Pro Text, -apple-system, sans-serif',
              fontSize: '17px',
              fontWeight: 400,
              lineHeight: '1.47',
              letterSpacing: '-0.374px',
              borderRadius: '9999px',
              padding: '11px 22px',
              border: 'none',
              cursor: 'pointer',
              transition: 'transform 0.15s',
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'scale(0.95)'
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            了解更多
          </button>
          <button
            style={{
              background: 'transparent',
              color: '#0066cc',
              fontFamily: 'SF Pro Text, -apple-system, sans-serif',
              fontSize: '17px',
              fontWeight: 400,
              lineHeight: '1.47',
              letterSpacing: '-0.374px',
              borderRadius: '9999px',
              padding: '11px 22px',
              border: '1px solid #0066cc',
              cursor: 'pointer',
              transition: 'transform 0.15s',
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'scale(0.95)'
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            购买
          </button>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 1.2, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span
          style={{
            color: '#7a7a7a',
            fontSize: '12px',
            fontWeight: 400,
            letterSpacing: '-0.12px',
          }}
        >
          向下滚动
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '24px',
            height: '40px',
            borderRadius: '12px',
            border: '1.5px solid rgba(0,0,0,0.2)',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: '3px',
              height: '8px',
              borderRadius: '2px',
              background: '#0066cc',
              position: 'absolute',
              left: '50%',
              top: '6px',
              transform: 'translateX(-50%)',
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
