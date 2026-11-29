import { ImageResponse } from 'next/og'

export const alt = 'Unofficial payment notification. This page does not establish that funds have been transferred or cleared.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '62px 72px',
          background: 'linear-gradient(135deg, #f6faf8 0%, #edf4f0 100%)',
          color: '#17324c',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{
            width: 70,
            height: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 19,
            background: '#173b5e',
          }}>
            <svg width="42" height="42" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M47 35h48l20 20v69H47z" fill="white" />
              <path d="M95 35v22h20" stroke="#dfeae4" strokeWidth="7" strokeLinejoin="round" />
              <path d="M61 76h40M61 92h40" stroke="#7890a2" strokeWidth="7" strokeLinecap="round" />
              <path d="M61 108h23" stroke="#78b18a" strokeWidth="8" strokeLinecap="round" />
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 27, fontWeight: 700, letterSpacing: '-0.6px' }}>Payment Notice</span>
            <span style={{ fontSize: 15, color: '#718278' }}>Informational page</span>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 970 }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            alignSelf: 'flex-start',
            padding: '11px 17px',
            borderRadius: 99,
            background: '#e4f0e7',
            color: '#3d704b',
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: '1.4px',
          }}>UNOFFICIAL PAYMENT NOTIFICATION</div>
          <div style={{ fontSize: 48, lineHeight: 1.18, fontWeight: 700, letterSpacing: '-1.8px' }}>
            Payment details for review
          </div>
          <div style={{ fontSize: 25, lineHeight: 1.45, color: '#536b5f' }}>
            This page does not establish that funds have been transferred or cleared.
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #d7e4dc', paddingTop: 22, color: '#6e8176', fontSize: 16 }}>
          <span>Not issued by or affiliated with a financial institution</span>
          <span>Illustrative · Unverified</span>
        </div>
      </div>
    ),
    size,
  )
}
