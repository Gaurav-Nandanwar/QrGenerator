import { forwardRef, useMemo } from 'react'
import QRCode from 'react-qr-code'

export const FRAME_STYLES = {
  minimal: {
    label: 'Minimal',
    description: 'Clean card without border',
    previewClass: 'rounded-2xl border border-slate-200 bg-slate-100',
    cardBackground: 'rgba(255,255,255,0.92)',
    cardRadius: 32,
    padding: 24,
    borderWidth: 0,
    borderColor: 'transparent',
    shadow: '0 28px 65px -35px rgba(79,70,229,0.55)',
  },
  bordered: {
    label: 'Bordered',
    description: 'Thick outline for emphasis',
    previewClass: 'rounded-[2.25rem] border-[6px] border-indigo-400 bg-white shadow',
    cardBackground: '#ffffff',
    cardRadius: 40,
    padding: 28,
    borderWidth: 6,
    borderColor: '#6366F1',
    shadow: '0 30px 70px -25px rgba(99,102,241,0.55)',
  },
  glow: {
    label: 'Glow',
    description: 'Soft glow similar to QRFY',
    previewClass: 'rounded-[2.5rem] border border-transparent bg-gradient-to-br from-indigo-500/10 via-white to-purple-500/10 shadow-[0_40px_90px_-30px_rgba(129,140,248,0.65)]',
    cardBackground: 'rgba(255,255,255,0.9)',
    cardRadius: 42,
    padding: 32,
    borderWidth: 0,
    borderColor: 'transparent',
    shadow: '0 45px 100px -40px rgba(124,58,237,0.55)',
  },
}

export const SHAPE_STYLES = {
  square: {
    label: 'Square',
    description: 'Sharp, professional look',
    previewClass: 'rounded-2xl',
    borderRadius: 24,
  },
  rounded: {
    label: 'Rounded',
    description: 'Softer bubble edges',
    previewClass: 'rounded-[2.5rem]',
    borderRadius: 40,
  },
  circle: {
    label: 'Circle',
    description: 'Perfect circle container',
    previewClass: 'rounded-full',
    borderRadius: 9999,
  },
}

const QrPreview = forwardRef(function QrPreview(
  { qrValue, customization, onDownload, onReset },
  ref,
) {
  const frameConfig = FRAME_STYLES[customization.frame] ?? FRAME_STYLES.minimal
  const shapeConfig = SHAPE_STYLES[customization.shape] ?? SHAPE_STYLES.square

  const logoSize = useMemo(() => Math.max(48, Math.round(customization.size * 0.2)), [customization.size])

  return (
    <div className="space-y-6">
      <div className="flex justify-center">
        <div
          ref={ref}
          className="relative"
          style={{
            padding: frameConfig.padding,
            background: frameConfig.cardBackground,
            borderRadius: frameConfig.cardRadius,
            border: `${frameConfig.borderWidth}px solid ${frameConfig.borderColor}`,
            boxShadow: frameConfig.shadow,
          }}
        >
          <div
            className="relative flex items-center justify-center"
            style={{
              borderRadius: shapeConfig.borderRadius,
              overflow: 'hidden',
              background: customization.backgroundColor,
              width: customization.size + 32,
              height: customization.size + 32,
              padding: 16,
              boxSizing: 'border-box',
            }}
          >
            <QRCode
              value={qrValue}
              size={customization.size}
              bgColor={customization.backgroundColor}
              fgColor={customization.foregroundColor}
              level="H"
            />
            {customization.logo?.dataUrl && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div
                  className="flex items-center justify-center rounded-2xl border border-white/60 bg-white/90 shadow-lg"
                  style={{
                    width: logoSize,
                    height: logoSize,
                  }}
                >
                  <img
                    src={customization.logo.dataUrl}
                    alt="Logo"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onDownload}
          className="rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white shadow-lg hover:bg-slate-800"
        >
          Download PNG
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-slate-300 px-6 py-2 text-sm font-semibold text-slate-600 hover:border-slate-400 hover:text-slate-800"
        >
          Reset
        </button>
      </div>
    </div>
  )
})

export default QrPreview
