import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Section from './components/Section'
import SpecSection from './components/SpecSection'
import Footer from './components/Footer'

function App() {
  return (
    <div style={{ background: '#f5f5f7', minHeight: '100vh' }}>
      <Navbar />
      
      {/* Hero - White */}
      <div style={{ background: '#ffffff' }}>
        <Hero />
      </div>

      {/* Section 1: 全场景理解 - Dark */}
      <div style={{ background: '#272729' }}>
        <SpecSection
          title="全场景理解"
          subtitle="See everything. Understand everything."
          tag="五感融合"
          image="/images/iphone-17-pro-camera.jpg"
          features={[
            { title: "视觉感知", desc: "48MP Fusion 广角摄像头 + LiDAR，实时构建 3D 环境模型。" },
            { title: "听觉感知", desc: "三麦克风阵列 + 声纹识别。在嘈杂环境中精准定位声源。" },
            { title: "空间定位", desc: "12 轴惯性测量单元 + GPS + 蓝牙信标，厘米级精度定位。" },
          ]}
          reverse
        />
      </div>

      {/* Section 2: 思维直觉 - White */}
      <div style={{ background: '#ffffff' }}>
        <SpecSection
          title="思维直觉"
          subtitle="No commands needed. It just knows."
          tag="意图预判"
          image="/images/iphone-17-pro-zoom.jpg"
          features={[
            { title: "意图引擎", desc: "基于上下文理解你的需求。你说'找个安静的地方'，它自动筛选、预订、导航。" },
            { title: "情境记忆", desc: "记住对话历史、使用场景、个人偏好。每次交互都比上一次更懂你。" },
            { title: "主动建议", desc: "不是被动响应，而是主动提供帮助。在正确的时间提供正确的信息。" },
          ]}
        />
      </div>

      {/* Section 3: 记忆延伸 - Dark */}
      <div style={{ background: '#272729' }}>
        <SpecSection
          title="记忆延伸"
          subtitle="Your second brain. Never forget anything."
          tag="数字记忆器官"
          image="/images/iphone-17-pro-18mp.jpg"
          features={[
            { title: "人生档案", desc: "自动归档照片、消息、对话、地点。时间线式记忆图谱，随时回溯。" },
            { title: "关系图谱", desc: "学习你的人际网络——谁重要、多久没联系、对方偏好什么。" },
            { title: "知识积累", desc: "阅读、搜索、收藏的内容自动整理成知识库。比你的大脑更可靠。" },
          ]}
          reverse
        />
      </div>

      {/* Section 4: 创造共生 - White */}
      <div style={{ background: '#ffffff' }}>
        <SpecSection
          title="创造共生"
          subtitle="Not an assistant. A creative partner."
          tag="共创模式"
          image="/images/iphone-17-pro-ai.jpg"
          features={[
            { title: "代码共生", desc: "写代码时，它在旁边读、在旁边改、在旁边问。不是补全，是对话。" },
            { title: "视觉创作", desc: "描述你想要的画面，它生成初稿。你调风格，它实现细节。" },
            { title: "文字创作", desc: "写邮件、写报告、写诗——它有你的写作风格，但比你更有灵感。" },
          ]}
        />
      </div>

      {/* Product Configurator - Dark */}
      <div style={{ background: '#272729' }}>
        <Section height="100vh" align="center" gap="80px">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ textAlign: 'center', maxWidth: '700px', padding: '80px 24px' }}
          >
            <p
              style={{
                fontFamily: 'SF Pro Display, -apple-system, sans-serif',
                fontSize: '21px',
                fontWeight: 600,
                lineHeight: '1.19',
                letterSpacing: '0.231px',
                color: '#7a7a7a',
                marginBottom: '12px',
              }}
            >
              配置你的 EATiNG Mind
            </p>
            <h1
              style={{
                fontFamily: 'SF Pro Display, -apple-system, sans-serif',
                fontSize: 'clamp(40px, 5vw, 56px)',
                fontWeight: 600,
                lineHeight: '1.07',
                letterSpacing: '-0.28px',
                color: '#ffffff',
                marginBottom: '48px',
              }}
            >
              钛金属。纯黑色。你的。
            </h1>
          </motion.div>
        </Section>

        {/* Phone Showcase */}
        <Section height="100vh" align="center" justify="center">
          <PhoneShowcase />
        </Section>

        {/* Configurator - White */}
        <div style={{ background: '#ffffff', padding: '80px 24px' }}>
          <div style={{ maxWidth: '980px', margin: '0 auto' }}>
            <h2
              style={{
                fontFamily: 'SF Pro Display, -apple-system, sans-serif',
                fontSize: '40px',
                fontWeight: 600,
                lineHeight: '1.1',
                letterSpacing: '0',
                color: '#1d1d1f',
                marginBottom: '32px',
                textAlign: 'center',
              }}
            >
              选择你的配置
            </h2>
            
            {/* Color Selection */}
            <div style={{ marginBottom: '48px' }}>
              <p
                style={{
                  fontFamily: 'SF Pro Text, -apple-system, sans-serif',
                  fontSize: '17px',
                  fontWeight: 600,
                  lineHeight: '1.24',
                  letterSpacing: '-0.374px',
                  color: '#1d1d1f',
                  marginBottom: '16px',
                }}
              >
                颜色
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {['天然钛金属', '黑色钛金属', '白色钛金属'].map((color) => (
                  <div
                    key={color}
                    style={{
                      fontFamily: 'SF Pro Text, -apple-system, sans-serif',
                      fontSize: '14px',
                      fontWeight: 400,
                      lineHeight: '1.43',
                      letterSpacing: '-0.224px',
                      color: '#1d1d1f',
                      padding: '12px 16px',
                      borderRadius: '9999px',
                      border: '1px solid #e0e0e0',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#0066cc' }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#e0e0e0' }}
                  >
                    {color}
                  </div>
                ))}
              </div>
            </div>

            {/* Storage Selection */}
            <div style={{ marginBottom: '48px' }}>
              <p
                style={{
                  fontFamily: 'SF Pro Text, -apple-system, sans-serif',
                  fontSize: '17px',
                  fontWeight: 600,
                  lineHeight: '1.24',
                  letterSpacing: '-0.374px',
                  color: '#1d1d1f',
                  marginBottom: '16px',
                }}
              >
                存储容量
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                {[
                  { size: '256GB', price: '¥9,999' },
                  { size: '512GB', price: '¥11,999' },
                  { size: '1TB', price: '¥14,999' },
                ].map((config) => (
                  <div
                    key={config.size}
                    style={{
                      border: '1px solid #e0e0e0',
                      borderRadius: '18px',
                      padding: '24px',
                      textAlign: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#0066cc' }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#e0e0e0' }}
                  >
                    <p
                      style={{
                        fontFamily: 'SF Pro Text, -apple-system, sans-serif',
                        fontSize: '17px',
                        fontWeight: 600,
                        lineHeight: '1.24',
                        letterSpacing: '-0.374px',
                        color: '#1d1d1f',
                        marginBottom: '8px',
                      }}
                    >
                      {config.size}
                    </p>
                    <p
                      style={{
                        fontFamily: 'SF Pro Text, -apple-system, sans-serif',
                        fontSize: '17px',
                        fontWeight: 400,
                        lineHeight: '1.47',
                        letterSpacing: '-0.374px',
                        color: '#1d1d1f',
                      }}
                    >
                      {config.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <button
                style={{
                  background: '#0066cc',
                  color: '#ffffff',
                  fontFamily: 'SF Pro Text, -apple-system, sans-serif',
                  fontSize: '18px',
                  fontWeight: 300,
                  lineHeight: '1.0',
                  letterSpacing: '0',
                  borderRadius: '9999px',
                  padding: '14px 28px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'transform 0.15s',
                }}
                onMouseDown={(e) => { e.currentTarget.style.transform = 'scale(0.95)' }}
                onMouseUp={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
              >
                立即购买
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  )
}

function PhoneShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
      style={{
        position: 'relative',
        width: 'clamp(280px, 40vw, 420px)',
        height: 'clamp(560px, 80vh, 840px)',
      }}
    >
      {/* Phone body - iPhone 17 Pro style */}
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '52px',
          background: 'linear-gradient(145deg, #2a2a2c 0%, #1a1a1c 50%, #0f0f10 100%)',
          boxShadow: '0 3px 30px rgba(0,0,0,0.22), inset 0 0 0 2px rgba(255,255,255,0.08)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Screen */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            right: '12px',
            bottom: '12px',
            borderRadius: '42px',
            background: 'linear-gradient(180deg, #0a0a0a 0%, #111 100%)',
            overflow: 'hidden',
          }}
        >
          {/* Dynamic Island */}
          <div
            style={{
              position: 'absolute',
              top: '16px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '120px',
              height: '34px',
              borderRadius: '20px',
              background: '#000',
              zIndex: 10,
            }}
          />
          
          {/* Screen content */}
          <div style={{ padding: '70px 30px 30px', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <p
                style={{
                  color: '#ffffff',
                  fontSize: '28px',
                  fontWeight: 600,
                  lineHeight: '1.14',
                  letterSpacing: '0.196px',
                  marginBottom: '8px',
                }}
              >
                EATiNG Mind
              </p>
              <p
                style={{
                  color: '#7a7a7a',
                  fontSize: '14px',
                  fontWeight: 400,
                  lineHeight: '1.43',
                  letterSpacing: '-0.224px',
                }}
              >
                基于 iPhone 17 Pro · 早上好 ☀️
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              style={{ marginTop: '40px', flex: 1 }}
            >
              {/* AI thinking visualization */}
              <div
                style={{
                  width: '100%',
                  aspectRatio: '1',
                  borderRadius: '30px',
                  background: 'linear-gradient(135deg, rgba(0,102,204,0.15) 0%, rgba(0,102,204,0.05) 100%)',
                  border: '1px solid rgba(0,102,204,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                }}
              >
                <motion.div
                  animate={isInView ? { scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] } : {}}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(0,102,204,0.6) 0%, transparent 70%)',
                  }}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              <p
                style={{
                  color: 'rgba(255,255,255,0.5)',
                  fontSize: '12px',
                  fontWeight: 400,
                  lineHeight: '1.0',
                  letterSpacing: '-0.12px',
                  textAlign: 'center',
                }}
              >
                基于上下文理解你的需求
              </p>
            </motion.div>
          </div>
        </div>

        {/* Side button */}
        <div
          style={{
            position: 'absolute',
            right: '-3px',
            top: '200px',
            width: '6px',
            height: '80px',
            borderRadius: '0 3px 3px 0',
            background: 'linear-gradient(180deg, #333 0%, #222 100%)',
          }}
        />
      </div>
    </motion.div>
  )
}

export default App
