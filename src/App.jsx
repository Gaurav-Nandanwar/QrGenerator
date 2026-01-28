import { useMemo, useRef, useState, useEffect } from 'react'
import html2canvas from 'html2canvas'
import Tabs from './components/Tabs'
import QrForm from './components/QrForm'
import CustomizationPanel from './components/CustomizationPanel'
import QrPreview from './components/QrPreview'
import HistoryPanel from './components/HistoryPanel'
import { generateQrContent } from './utils/generateQrContent'
import './App.css'

const TAB_OPTIONS = ['Text', 'Website', 'Wi-Fi', 'VCard', 'Email', 'SMS', 'WhatsApp', 'Event']
const MAX_FILE_SIZE_MB = 10
const MAX_QR_VALUE_LENGTH = 2950

const initialFormState = {
  Text: { text: '' },
  Website: { url: '' },
  'Wi-Fi': { ssid: '', password: '', security: 'WPA/WPA2' },
  VCard: {
    firstName: '',
    lastName: '',
    phone: '',
    mobile: '',
    email: '',
    website: '',
    company: '',
    jobTitle: '',
    street: '',
    city: '',
    zip: '',
    country: '',
  },
  Email: { email: '', subject: '', body: '' },
  SMS: { phone: '', message: '' },
  WhatsApp: { phone: '', message: '' },
  Event: {
    title: '',
    location: '',
    startTime: '',
    endTime: '',
    description: '',
  },
}

const createInitialForms = () => JSON.parse(JSON.stringify(initialFormState))

const defaultCustomization = {
  foregroundColor: '#111827',
  backgroundColor: '#FFFFFF',
  frame: 'glow',
  shape: 'rounded',
  size: 256,
  logo: { dataUrl: '', name: '' },
}

function App() {
  const [selectedTab, setSelectedTab] = useState('Text')
  const [forms, setForms] = useState(() => createInitialForms())
  const [qrValue, setQrValue] = useState('')
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' })
  const [customization, setCustomization] = useState(defaultCustomization)
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('qr_history')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('qr_history', JSON.stringify(history))
  }, [history])

  const previewRef = useRef(null)



  const handleTabSelect = (tab) => {
    setSelectedTab(tab)
    setStatusMessage({ type: '', text: '' })
  }

  const handleFieldChange = (tab, field, value) => {
    setForms((previous) => ({
      ...previous,
      [tab]: {
        ...previous[tab],
        [field]: value,
      },
    }))
    setStatusMessage({ type: '', text: '' })
  }



  const validateForm = () => {
    setStatusMessage({ type: '', text: '' })

    switch (selectedTab) {
      case 'Text':
        if (!forms.Text.text.trim()) return 'Please enter some text.'
        if (forms.Text.text.length > MAX_QR_VALUE_LENGTH) return 'Text is too long.'
        break
      case 'Website':
        if (!forms.Website.url.trim()) return 'Please enter a URL.'
        try {
          const parsed = new URL(forms.Website.url)
          if (!parsed.protocol) return 'Include protocol (https://).'
        } catch {
          return 'Invalid URL.'
        }
        break
      case 'Wi-Fi':
        if (!forms['Wi-Fi'].ssid.trim()) return 'SSID is required.'
        if (forms['Wi-Fi'].security !== 'None' && !forms['Wi-Fi'].password) return 'Password is required.'
        break
      case 'VCard':
        if (!forms.VCard.firstName.trim() && !forms.VCard.lastName.trim()) return 'Name is required.'
        if (!forms.VCard.phone.trim() && !forms.VCard.email.trim()) return 'Phone or Email is required.'
        break
      case 'Email':
        if (!forms.Email.email.trim()) return 'Recipient email is required.'
        break
      case 'SMS':
      case 'WhatsApp':
        if (!forms[selectedTab].phone.trim()) return 'Phone number is required.'
        break
      case 'Event':
        if (!forms.Event.title.trim()) return 'Event title is required.'
        if (!forms.Event.startTime) return 'Start time is required.'
        break
      default:
        break
    }
    return ''
  }

  const handleGenerate = () => {
    const error = validateForm()
    if (error) {
      setStatusMessage({ type: 'error', text: error })
      return
    }

    const payload = (() => {
      switch (selectedTab) {
        case 'Text':
          return { text: forms.Text.text }
        case 'Website':
          return { url: forms.Website.url }
        case 'Wi-Fi': {
          const wifiSecurity = forms['Wi-Fi'].security === 'None' ? 'nopass' : forms['Wi-Fi'].security
          return {
            ssid: forms['Wi-Fi'].ssid,
            password: forms['Wi-Fi'].security === 'None' ? '' : forms['Wi-Fi'].password,
            security: wifiSecurity,
          }
        }
        case 'VCard':
          return { ...forms.VCard }
        case 'Email':
          return { ...forms.Email }
        case 'SMS':
          return { ...forms.SMS }
        case 'WhatsApp':
          return { ...forms.WhatsApp }
        case 'Event':
          return { ...forms.Event }
        default:
          return {}
      }
    })()

    const nextValue = generateQrContent(selectedTab, payload)
    if (!nextValue) {
      setStatusMessage({ type: 'error', text: 'Unable to generate QR content. Please check your input.' })
      return
    }

    if (nextValue.length > MAX_QR_VALUE_LENGTH) {
      setStatusMessage({
        type: 'error',
        text: 'The generated content is too large for a QR code. Try reducing the amount of data.',
      })
      return
    }

    setQrValue(nextValue)
    setStatusMessage({ type: 'success', text: 'QR code generated successfully!' })

    setHistory((prev) => {
      const newItem = {
        type: selectedTab,
        data: payload,
        date: new Date().toISOString(),
        qrValue: nextValue,
      }
      const newHistory = [newItem, ...prev].slice(0, 20)
      return newHistory
    })
  }

  const handleCustomizationChange = (field, value) => {
    setCustomization((previous) => {
      if (field === 'size') {
        const nextSize = Number.isNaN(value) ? previous.size : Math.min(512, Math.max(180, value))
        return { ...previous, size: nextSize }
      }
      return {
        ...previous,
        [field]: value,
      }
    })
  }

  const handleLogoUpload = (file) => {
    const maxBytes = 5 * 1024 * 1024
    if (file.size > maxBytes) {
      setStatusMessage({ type: 'error', text: 'Logo file should be 5MB or smaller.' })
      return
    }

    setStatusMessage({ type: '', text: '' })

    const reader = new FileReader()
    reader.onloadend = () => {
      setCustomization((previous) => ({
        ...previous,
        logo: { dataUrl: reader.result, name: file.name },
      }))
    }
    reader.readAsDataURL(file)
  }

  const handleLogoRemove = () => {
    setCustomization((previous) => ({
      ...previous,
      logo: { dataUrl: '', name: '' },
    }))
  }

  const handleDownload = async () => {
    if (!qrValue || !previewRef.current) {
      setStatusMessage({ type: 'error', text: 'Generate a QR code before downloading.' })
      return
    }

    const canvas = await html2canvas(previewRef.current, {
      backgroundColor: null,
      scale: 3,
      useCORS: true,
    })
    canvas.toBlob((blob) => {
      if (!blob) {
        setStatusMessage({ type: 'error', text: 'Could not prepare image download.' })
        return
      }
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'qr-code.png'
      link.click()
      URL.revokeObjectURL(link.href)
      setStatusMessage({ type: 'success', text: 'QR code downloaded as PNG.' })
    })
  }

  const handleReset = () => {
    setForms(createInitialForms())
    setCustomization(defaultCustomization)
    setQrValue('')
    setStatusMessage({ type: '', text: '' })
  }

  const status = useMemo(() => statusMessage, [statusMessage])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-800 py-12 px-4">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="text-center text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-sm text-white/80 mb-4 border border-white/20 backdrop-blur">
            Design-rich QR codes
          </span>
          <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">Advanced QR Code Generator</h1>
          <p className="mt-3 text-lg text-white/80">
            Create branded QR codes from links, Wi-Fi credentials, contacts, and more.
          </p>
        </header>

        <main className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <section className="space-y-6 rounded-3xl border border-white/20 bg-white/10 p-6 md:p-8 text-white shadow-[0_40px_80px_-40px_rgba(129,140,248,0.65)] backdrop-blur">
            <Tabs options={TAB_OPTIONS} selected={selectedTab} onSelect={handleTabSelect} />

            <QrForm
              selectedTab={selectedTab}
              formData={forms[selectedTab]}
              onFieldChange={handleFieldChange}
              onGenerate={handleGenerate}
              statusMessage={status}
            />
          </section>

          <section className="space-y-6">
            {qrValue ? (
              <CustomizationPanel
                customization={customization}
                onChange={handleCustomizationChange}
                onLogoUpload={handleLogoUpload}
                onLogoRemove={handleLogoRemove}
              />
            ) : (
              <div className="rounded-3xl border border-dashed border-white/30 bg-white/10 p-8 text-center text-white/70 backdrop-blur">
                <p className="text-lg font-medium">Customize options appear once you generate a QR code.</p>
                <p className="mt-2 text-sm text-white/60">Select a tab, fill in the form, and click “Generate QR”.</p>
              </div>
            )}

            {qrValue && (
              <QrPreview
                ref={previewRef}
                qrValue={qrValue}
                customization={customization}
                onDownload={handleDownload}
                onReset={handleReset}
              />
            )}

            <HistoryPanel
              history={history}
              onSelect={(item) => {
                setSelectedTab(item.type)
                setForms((prev) => ({ ...prev, [item.type]: item.data }))
                setQrValue(item.qrValue)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              onClear={() => setHistory([])}
            />
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
