import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: '44px',
        background: 'rgba(0,0,0,0.8)',
        backdropFilter: 'saturate(180%) blur(20px)',
        WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
      }}
    >
      <a
        href="#"
        style={{
          color: '#ffffff',
          fontFamily: 'SF Pro Display, -apple-system, sans-serif',
          fontSize: '12px',
          fontWeight: 600,
          lineHeight: '1.0',
          letterSpacing: '-0.12px',
          textDecoration: 'none',
          opacity: '0.92',
        }}
      >
        EATiNG Mind
      </a>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
        {['特性', '规格', '配置'].map((link) => (
          <a
            key={link}
            href={`#${link}`}
            style={{
              color: 'rgba(255,255,255,0.8)',
              fontFamily: 'SF Pro Text, -apple-system, sans-serif',
              fontSize: '12px',
              fontWeight: 400,
              lineHeight: '1.0',
              letterSpacing: '-0.12px',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#ffffff'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(255,255,255,0.8)'
            }}
          >
            {link}
          </a>
        ))}
        <button
          style={{
            background: '#0066cc',
            color: '#ffffff',
            fontFamily: 'SF Pro Text, -apple-system, sans-serif',
            fontSize: '12px',
            fontWeight: 400,
            lineHeight: '1.0',
            letterSpacing: '-0.12px',
            borderRadius: '9999px',
            padding: '6px 14px',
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
          购买
        </button>
      </div>
    </motion.nav>
  )
}
