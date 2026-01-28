function LogoUploader({ logo, onUpload, onClear }) {
  const handleChange = (event) => {
    const file = event.target.files?.[0]
    if (file) {
      onUpload(file)
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Logo</h3>
        <span className="text-xs text-slate-400">Optional center image</span>
      </div>
      <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500 hover:border-indigo-300">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl font-bold text-indigo-500 shadow-inner">
          +
        </span>
        <div>
          <p className="font-semibold text-slate-600">Upload logo</p>
          <p className="text-xs text-slate-400">PNG, JPG, or SVG up to 5MB</p>
        </div>
        <input type="file" accept="image/png,image/jpeg,image/svg+xml" className="hidden" onChange={handleChange} />
      </label>
      {logo?.dataUrl ? (
        <div className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-sm">
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
            <img src={logo.dataUrl} alt="Logo preview" className="max-h-16 max-w-16 object-contain" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-slate-700">{logo.name}</p>
            <p className="text-xs text-slate-400">Displayed in the center of your QR.</p>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 hover:border-slate-300 hover:text-slate-700"
          >
            Remove
          </button>
        </div>
      ) : (
        <p className="text-xs text-slate-400">No logo uploaded.</p>
      )}
    </div>
  )
}

export default LogoUploader
