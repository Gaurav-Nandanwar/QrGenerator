function FrameSelector({ value, onChange, options }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Frame</h3>
        <span className="text-xs text-slate-400">Pick a border style</span>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {Object.entries(options).map(([key, config]) => {
          const isActive = key === value
          return (
            <button
              key={key}
              type="button"
              onClick={() => onChange(key)}
              className={`rounded-2xl border p-4 text-left transition ${
                isActive
                  ? 'border-indigo-400 bg-indigo-50 shadow-lg shadow-indigo-200/70'
                  : 'border-slate-200 bg-white hover:border-indigo-200'
              }`}
            >
              <p className="text-sm font-semibold text-slate-700">{config.label}</p>
              <p className="mt-1 text-xs text-slate-500">{config.description}</p>
              <div className="mt-3 flex items-center justify-center">
                <span className={`inline-block h-14 w-14 ${config.previewClass}`} />
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default FrameSelector
