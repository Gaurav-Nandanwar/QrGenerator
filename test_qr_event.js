import { generateQrContent } from './src/utils/generateQrContent.js';

const mockEventData = {
    title: 'Test Event',
    location: 'Test Location',
    startTime: '2023-10-27T10:00',
    endTime: '2023-10-27T12:00',
    description: 'This is a test event description.'
};

const generatedContent = generateQrContent('Event', mockEventData);

console.log('Generated Content:');
console.log(generatedContent);

if (generatedContent.includes('BEGIN:VCALENDAR') &&
    generatedContent.includes('END:VCALENDAR') &&
    generatedContent.includes('DTSTART:20231027T100000') &&
    generatedContent.includes('DTEND:20231027T120000')) {
    console.log('SUCCESS: Event QR content format is correct.');
} else {
    console.error('FAILURE: Event QR content format is incorrect.');
}
