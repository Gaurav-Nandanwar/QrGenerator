import { useState } from 'react'
import { ChromePicker } from 'react-color'
import FrameSelector from './FrameSelector'
import ShapeSelector from './ShapeSelector'
import LogoUploader from './LogoUploader'
import { FRAME_STYLES, SHAPE_STYLES } from './QrPreview'

const ColorInput = ({ label, color, onChange }) => {
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-2">
      <span className="text-sm font-medium text-slate-600">{label}</span>
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-3 py-2 text-left text-sm font-medium text-slate-700 shadow-sm hover:border-indigo-300"
        >
          <span>{color}</span>
          <span
            className="h-6 w-6 rounded-xl border border-slate-200"
            style={{ backgroundColor: color }}
          />
        </button>
        {open && (
          <div className="absolute z-30 mt-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
            <ChromePicker
              color={color}
              onChange={(value) => onChange(value.hex)}
              disableAlpha
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500 hover:border-indigo-300 hover:text-indigo-600"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

const CustomizationPanel = ({ customization, onChange, onLogoUpload, onLogoRemove }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
      <h2 className="text-2xl font-semibold text-slate-900">Customize</h2>
      <p className="text-sm text-slate-500">Fine-tune your QR code design</p>

      <div className="mt-6 space-y-6">
        <ColorInput
          label="Foreground"
          color={customization.foregroundColor}
          onChange={(value) => onChange('foregroundColor', value)}
        />
        <ColorInput
          label="Background"
          color={customization.backgroundColor}
          onChange={(value) => onChange('backgroundColor', value)}
        />

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-600">
            Size (pixels)
          </label>
          <input
            type="number"
            min="180"
            max="512"
            value={customization.size}
            onChange={(event) => onChange('size', Number(event.target.value))}
            className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-200"
          />
        </div>

        <FrameSelector
          value={customization.frame}
          onChange={(value) => onChange('frame', value)}
          options={FRAME_STYLES}
        />

        <ShapeSelector
          value={customization.shape}
          onChange={(value) => onChange('shape', value)}
          options={SHAPE_STYLES}
        />

        <LogoUploader
          logo={customization.logo}
          onUpload={onLogoUpload}
          onClear={onLogoRemove}
        />
      </div>
    </div>
  )
}

export default CustomizationPanel
