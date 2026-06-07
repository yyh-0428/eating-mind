export default function Footer() {
  const columns = [
    {
      title: '产品',
      links: ['EATiNG Mind', 'EATiNG Mind SE', '配件'],
    },
    {
      title: '服务',
      links: ['EATiNG Cloud', 'EATiNG 协作', 'EATiNG 安全'],
    },
    {
      title: '支持',
      links: ['使用指南', '社区', '联系我们'],
    },
    {
      title: '关于',
      links: ['公司介绍', '愿景', '隐私政策', '使用条款'],
    },
  ]

  return (
    <footer
      style={{
        background: '#f5f5f7',
        padding: '64px 24px 32px',
        borderTop: '1px solid #e0e0e0',
      }}
    >
      <div style={{ maxWidth: '980px', margin: '0 auto' }}>
        {/* Disclaimer */}
        <p
          style={{
            fontFamily: 'SF Pro Text, -apple-system, sans-serif',
            fontSize: '12px',
            fontWeight: 400,
            lineHeight: '1.43',
            letterSpacing: '-0.224px',
            color: '#7a7a7a',
            marginBottom: '24px',
            paddingBottom: '16px',
            borderBottom: '1px solid #e0e0e0',
          }}
        >
          * EATiNG Mind 为概念设计，所有功能和参数均为示意。
        </p>

        {/* Links */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '24px',
            marginBottom: '32px',
          }}
        >
          {columns.map((col) => (
            <div key={col.title}>
              <p
                style={{
                  fontFamily: 'SF Pro Text, -apple-system, sans-serif',
                  fontSize: '12px',
                  fontWeight: 600,
                  lineHeight: '1.0',
                  letterSpacing: '-0.12px',
                  color: '#1d1d1f',
                  marginBottom: '12px',
                }}
              >
                {col.title}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {col.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    style={{
                      fontFamily: 'SF Pro Text, -apple-system, sans-serif',
                      fontSize: '12px',
                      fontWeight: 400,
                      lineHeight: '1.43',
                      letterSpacing: '-0.224px',
                      color: '#0066cc',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.textDecoration = 'underline'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.textDecoration = 'none'
                    }}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            paddingTop: '16px',
            borderTop: '1px solid #e0e0e0',
          }}
        >
          <p
            style={{
              fontFamily: 'SF Pro Text, -apple-system, sans-serif',
              fontSize: '12px',
              fontWeight: 400,
              lineHeight: '1.43',
              color: '#7a7a7a',
            }}
          >
            Copyright © 2026 EATiNG Mind. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            {['隐私政策', '使用条款', '销售政策', '法律信息'].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontFamily: 'SF Pro Text, -apple-system, sans-serif',
                  fontSize: '12px',
                  fontWeight: 400,
                  lineHeight: '1.43',
                  color: '#0066cc',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.textDecoration = 'underline'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.textDecoration = 'none'
                }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
