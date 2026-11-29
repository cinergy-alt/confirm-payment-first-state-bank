import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 42,
        background: '#173b5e',
      }}>
        <svg width="112" height="112" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M47 35h48l20 20v69H47z" fill="white" />
          <path d="M95 35v22h20" stroke="#dfeae4" strokeWidth="7" strokeLinejoin="round" />
          <path d="M61 76h40M61 92h40" stroke="#7890a2" strokeWidth="7" strokeLinecap="round" />
          <path d="M61 108h23" stroke="#78b18a" strokeWidth="8" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  )
}
