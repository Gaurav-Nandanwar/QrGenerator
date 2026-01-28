const Tabs = ({ options, selected, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2 rounded-3xl bg-white/10 p-2 backdrop-blur border border-white/20 shadow-[0_20px_40px_-24px_rgba(129,140,248,0.65)]">
      {options.map((option) => {
        const isActive = option === selected
        return (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            className={`relative flex-1 min-w-[120px] rounded-2xl px-4 py-2 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-200 focus-visible:ring-offset-transparent ${
              isActive
                ? 'bg-white text-indigo-600 shadow-lg shadow-indigo-200/70'
                : 'bg-white/5 text-white hover:bg-white/15'
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}

export default Tabs
