const QrForm = ({
  selectedTab,
  formData,
  onFieldChange,
  onGenerate,
  statusMessage,
}) => {
  const renderTabFields = () => {
    switch (selectedTab) {
      case 'Text':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/80" htmlFor="text-to-qr">
              Message or note
            </label>
            <textarea
              id="text-to-qr"
              value={formData.text}
              onChange={(event) => onFieldChange('Text', 'text', event.target.value)}
              placeholder="Write the text you want to encode..."
              rows={6}
              className="w-full resize-none rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
          </div>
        )
      case 'Website':
        return (
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/80" htmlFor="website-url">
              Website URL
            </label>
            <input
              id="website-url"
              type="url"
              value={formData.url}
              onChange={(event) => onFieldChange('Website', 'url', event.target.value)}
              placeholder="https://your-domain.com"
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
          </div>
        )
      case 'Wi-Fi':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80" htmlFor="wifi-ssid">
                Network name (SSID)
              </label>
              <input
                id="wifi-ssid"
                type="text"
                value={formData.ssid}
                onChange={(event) => onFieldChange('Wi-Fi', 'ssid', event.target.value)}
                placeholder="Home WiFi"
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80" htmlFor="wifi-password">
                Password
              </label>
              <input
                id="wifi-password"
                type="text"
                value={formData.password}
                onChange={(event) => onFieldChange('Wi-Fi', 'password', event.target.value)}
                placeholder="Only required for secure networks"
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80" htmlFor="wifi-security">
                Security type
              </label>
              <select
                id="wifi-security"
                value={formData.security}
                onChange={(event) => onFieldChange('Wi-Fi', 'security', event.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
              >
                <option value="WPA/WPA2">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="None">None</option>
              </select>
            </div>
          </div>
        )
      case 'VCard':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                value={formData.firstName}
                onChange={(e) => onFieldChange('VCard', 'firstName', e.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
              />
              <input
                type="text"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={(e) => onFieldChange('VCard', 'lastName', e.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="tel"
                placeholder="Mobile Phone"
                value={formData.mobile}
                onChange={(e) => onFieldChange('VCard', 'mobile', e.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
              />
              <input
                type="tel"
                placeholder="Work Phone"
                value={formData.phone}
                onChange={(e) => onFieldChange('VCard', 'phone', e.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
              />
            </div>
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => onFieldChange('VCard', 'email', e.target.value)}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
            <input
              type="url"
              placeholder="Website"
              value={formData.website}
              onChange={(e) => onFieldChange('VCard', 'website', e.target.value)}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Company"
                value={formData.company}
                onChange={(e) => onFieldChange('VCard', 'company', e.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
              />
              <input
                type="text"
                placeholder="Job Title"
                value={formData.jobTitle}
                onChange={(e) => onFieldChange('VCard', 'jobTitle', e.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
              />
            </div>
            <input
              type="text"
              placeholder="Street Address"
              value={formData.street}
              onChange={(e) => onFieldChange('VCard', 'street', e.target.value)}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
            <div className="grid grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={(e) => onFieldChange('VCard', 'city', e.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
              />
              <input
                type="text"
                placeholder="Zip"
                value={formData.zip}
                onChange={(e) => onFieldChange('VCard', 'zip', e.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
              />
              <input
                type="text"
                placeholder="Country"
                value={formData.country}
                onChange={(e) => onFieldChange('VCard', 'country', e.target.value)}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
              />
            </div>
          </div>
        )
      case 'Email':
        return (
          <div className="space-y-4">
            <input
              type="email"
              placeholder="Recipient Email"
              value={formData.email}
              onChange={(e) => onFieldChange('Email', 'email', e.target.value)}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
            <input
              type="text"
              placeholder="Subject"
              value={formData.subject}
              onChange={(e) => onFieldChange('Email', 'subject', e.target.value)}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
            <textarea
              placeholder="Body"
              value={formData.body}
              onChange={(e) => onFieldChange('Email', 'body', e.target.value)}
              rows={4}
              className="w-full resize-none rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
          </div>
        )
      case 'SMS':
      case 'WhatsApp':
        return (
          <div className="space-y-4">
            <input
              type="tel"
              placeholder="Phone Number (with country code)"
              value={formData.phone}
              onChange={(e) => onFieldChange(selectedTab, 'phone', e.target.value)}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
            <textarea
              placeholder="Message"
              value={formData.message}
              onChange={(e) => onFieldChange(selectedTab, 'message', e.target.value)}
              rows={4}
              className="w-full resize-none rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
          </div>
        )
      case 'Event':
        return (
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Event Title"
              value={formData.title}
              onChange={(e) => onFieldChange('Event', 'title', e.target.value)}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
            <input
              type="text"
              placeholder="Location"
              value={formData.location}
              onChange={(e) => onFieldChange('Event', 'location', e.target.value)}
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs text-white/70">Start Time</label>
                <input
                  type="datetime-local"
                  value={formData.startTime}
                  onChange={(e) => onFieldChange('Event', 'startTime', e.target.value)}
                  className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-white/70">End Time</label>
                <input
                  type="datetime-local"
                  value={formData.endTime}
                  onChange={(e) => onFieldChange('Event', 'endTime', e.target.value)}
                  className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
                />
              </div>
            </div>
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => onFieldChange('Event', 'description', e.target.value)}
              rows={3}
              className="w-full resize-none rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/70"
            />
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div>{renderTabFields()}</div>
      {statusMessage?.text && (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm font-medium ${statusMessage.type === 'error'
              ? 'border-red-300 bg-red-500/10 text-red-100'
              : 'border-emerald-300 bg-emerald-500/10 text-emerald-100'
            }`}
        >
          {statusMessage.text}
        </div>
      )}
      <button
        type="button"
        onClick={onGenerate}
        className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-6 py-3 text-lg font-semibold text-white shadow-lg transition hover:shadow-xl"
      >
        Generate QR
      </button>
    </div>
  )
}

export default QrForm
