function ShapeSelector({ value, onChange, options }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Shape</h3>
        <span className="text-xs text-slate-400">Control the QR container</span>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {Object.entries(options).map(([key, config]) => {
          const isActive = key === value
          return (
            <button
              key={key}
              type="button"
              onClick={() => onChange(key)}
              className={`flex flex-col items-center gap-2 rounded-2xl border px-4 py-5 text-center transition ${
                isActive
                  ? 'border-indigo-400 bg-indigo-50 text-indigo-600 shadow-lg shadow-indigo-200/60'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-500'
              }`}
            >
              <span className={`flex h-14 w-14 items-center justify-center border border-dashed border-current ${config.previewClass}`}>
                <span className="h-6 w-6 rounded-full bg-current/40" />
              </span>
              <div>
                <p className="text-sm font-semibold">{config.label}</p>
                <p className="text-xs text-slate-500">{config.description}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ShapeSelector
