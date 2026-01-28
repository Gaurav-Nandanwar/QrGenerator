const HistoryPanel = ({ history, onSelect, onClear }) => {
    if (!history.length) return null

    return (
        <div className="space-y-4 rounded-3xl border border-white/20 bg-white/10 p-6 text-white shadow-lg backdrop-blur">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">History</h3>
                <button
                    onClick={onClear}
                    className="text-xs text-white/60 hover:text-white"
                >
                    Clear All
                </button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {history.map((item, index) => (
                    <button
                        key={index}
                        onClick={() => onSelect(item)}
                        className="group relative flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 transition hover:bg-white/10"
                    >
                        <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white p-2">
                            {/* We can't easily render the QR here without another library or canvas, 
                   so we'll just show an icon or text summary */}
                            <div className="flex h-full w-full items-center justify-center text-slate-900">
                                <span className="text-xs font-bold">{item.type}</span>
                            </div>
                        </div>
                        <span className="w-full truncate text-center text-xs text-white/70 group-hover:text-white">
                            {new Date(item.date).toLocaleDateString()}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default HistoryPanel
