export const generateQrContent = (tab, data) => {
  switch (tab) {
    case 'Text':
      return data.text?.trim() ?? ''
    case 'Website':
      return data.url ?? ''
    case 'Wi-Fi':
      return `WIFI:T:${data.security};S:${escapeSpecialChars(data.ssid)};P:${escapeSpecialChars(data.password)};;`
    case 'VCard': {
      const { firstName, lastName, phone, mobile, email, website, company, jobTitle, street, city, zip, country } = data
      return `BEGIN:VCARD
VERSION:3.0
N:${lastName};${firstName};;;
FN:${firstName} ${lastName}
ORG:${company}
TITLE:${jobTitle}
TEL;TYPE=WORK,VOICE:${phone}
TEL;TYPE=CELL,VOICE:${mobile}
EMAIL:${email}
URL:${website}
ADR;TYPE=WORK:;;${street};${city};;${zip};${country}
END:VCARD`
    }
    case 'Email':
      return `mailto:${data.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.body)}`
    case 'SMS':
      return `smsto:${data.phone}:${data.message}`
    case 'WhatsApp':
      return `https://wa.me/${data.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(data.message)}`
    case 'Event': {
      const formatTime = (dateStr) => {
        if (!dateStr) return ''
        const cleanDate = dateStr.replace(/[-:]/g, '')
        return cleanDate.length === 13 ? `${cleanDate}00` : cleanDate
      }
      return `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${data.title}
LOCATION:${data.location}
DTSTART:${formatTime(data.startTime)}
DTEND:${formatTime(data.endTime)}
DESCRIPTION:${data.description}
END:VEVENT
END:VCALENDAR`
    }
    default:
      return ''
  }
}

const escapeSpecialChars = (value = '') => value.replace(/([\\;,":])/g, '\\$1')
