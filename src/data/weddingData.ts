export interface WeddingFunction {
  id: 'mata-pujan' | 'haldi' | 'mehendi' | 'sangeet' | 'pheras' | 'reception';
  name: string;
  maithiliName: string;
  dayDate: string;
  time: string;
  place: string;
  dressCode: string;
  colorLabel?: string;
  swatches: string[];
  accentColor: string;
}

export interface StoryPhoto {
  id: string;
  src: string;
  caption: string;
  maithiliCaption: string;
  alt: string;
}

export const WEDDING_INFO = {
  groomName: 'मनीष यादव',
  groomParents: 'बिकरु यादव & सुनीता देवी',
  brideName: 'Kajol Yadav',
  brideParents: 'राजा राम यादव & रमिला यादव',
  closingLine: 'With love, the Yadav families',
  maithiliClosingLine: 'सस्नेह, समस्त यादव परिवार',
  dateLabel: 'Sunday, 14 February 2027',
  timeLabel: '11:30 AM',
  cityLabel: 'Janakpur',
  venue: 'Party Palace Janakpur',
  fullAddress: 'Party Palace Janakpur, Janakpurdham, Nepal',
  mapsUrl: 'https://maps.app.goo.gl/pSHsnY3Ybx1JYgwf9',
  // Nepal Standard Time (UTC+05:45)
  targetIsoDate: '2027-02-14T11:30:00+05:45',
  musicUrl:
    '/assets/aistudio/Cinematic_Trendy_Wedding_Invitation_Video___Premium_Save_the_date___Dude_wedding_BGM___InspireStudio__EPu-ngwPbhk__59501a58.mp3',
  heroPhotoUrl: '/assets/aistudio/Kajol_1_75d31365.jpg',
};

export const WEDDING_FUNCTIONS: WeddingFunction[] = [
  {
    id: 'mata-pujan',
    name: 'Mata Pujan',
    maithiliName: 'माता पूजन',
    dayDate: 'Friday, 12 Feb 2027',
    time: '9:30 AM',
    place: 'Poolside Courtyard, The Janakpur Palace',
    dressCode: 'Traditional',
    swatches: ['#e8cf90', '#9c2c3f'],
    accentColor: '#9c2c3f',
  },
  {
    id: 'haldi',
    name: 'Haldi',
    maithiliName: 'हरदि समारोह',
    dayDate: 'Friday, 12 Feb 2027',
    time: '12:30 PM',
    place: 'Marigold Lawns, The Janakpur Palace',
    dressCode: 'Wear Yellow',
    colorLabel: 'Yellow',
    swatches: ['#f4c430'],
    accentColor: '#d49b00',
  },
  {
    id: 'mehendi',
    name: 'Mehendi',
    maithiliName: 'मेहन्दी उत्सव',
    dayDate: 'Saturday, 13 Feb 2027',
    time: '11:00 AM',
    place: 'Emerald Terrace, The Janakpur Palace',
    dressCode: 'Wear Green',
    colorLabel: 'Green',
    swatches: ['#1f7a52'],
    accentColor: '#1f7a52',
  },
  {
    id: 'sangeet',
    name: 'Sangeet',
    maithiliName: 'संगीत संध्या',
    dayDate: 'Saturday, 13 Feb 2027',
    time: '7:30 PM',
    place: 'Grand Crystal Ballroom',
    dressCode: 'Nepali-western',
    colorLabel: 'Purple & Pink',
    swatches: ['#7b2cbf', '#e84393'],
    accentColor: '#7b2cbf',
  },
  {
    id: 'pheras',
    name: 'Baraat & Pheras',
    maithiliName: 'बारात आ शुभ विवाह',
    dayDate: 'Sunday, 14 Feb 2027',
    time: '10:00 AM',
    place: 'Main Royal Mandap',
    dressCode: 'Festive',
    colorLabel: 'Red & Gold',
    swatches: ['#b22222', '#d4af37'],
    accentColor: '#9b1c26',
  },
  {
    id: 'reception',
    name: 'Reception',
    maithiliName: 'भव्य स्वागत भोज',
    dayDate: 'Sunday, 14 Feb 2027',
    time: '7:30 PM',
    place: 'Imperial Banquet Hall',
    dressCode: 'Formal / Evening Wear',
    swatches: ['#6e1f2f', '#d8b878'],
    accentColor: '#6e1f2f',
  },
];

export const STORY_PHOTOS: StoryPhoto[] = [
  {
    id: 'story-1',
    src: '/assets/aistudio/Manish_5_584c275a.jpg',
    caption: 'Two hearts, one quiet rose',
    maithiliCaption: 'दुइ हृदय, एक प्रेमक संगम',
    alt: 'Manish and Kajol sitting together with a red rose',
  },
  {
    id: 'story-2',
    src: '/assets/aistudio/Kajol_1_75d31365.jpg',
    caption: 'Golden grace & Mithila warmth',
    maithiliCaption: 'सोनहला साड़ी मे काजोल',
    alt: 'Kajol Yadav smiling in a golden yellow saree',
  },
  {
    id: 'story-3',
    src: '/assets/aistudio/Manish_2_73a8c271.jpg',
    caption: 'Beneath the Himalayan peaks',
    maithiliCaption: 'हिमालयक पावन छाया मे',
    alt: 'Manish Yadav with snow-capped Himalayan peak in the background',
  },
  {
    id: 'story-4',
    src: '/assets/aistudio/Manish_6_91721b37.jpg',
    caption: 'Blessings at sacred Janaki Mandir',
    maithiliCaption: 'जानकी मंदिरक पावन आशीर्वाद',
    alt: 'Manish standing before the colorful archways of Janaki Mandir in Janakpur',
  },
  {
    id: 'story-5',
    src: '/assets/aistudio/Manish_1_458ad987.jpg',
    caption: 'Calm moments before forever',
    maithiliCaption: 'नव जीवनक मधुर प्रतीक्षा',
    alt: 'Manish Yadav outdoors portrait',
  },
  {
    id: 'story-6',
    src: '/assets/aistudio/Manish_4_7545108e.jpg',
    caption: 'Serenity beneath the Bodhi shade',
    maithiliCaption: 'शान्ति आ सद्भावक भाव',
    alt: 'Manish Yadav meditating peacefully beneath a tree',
  },
  {
    id: 'story-7',
    src: '/assets/aistudio/Manish_3_f1e91a2e.jpg',
    caption: 'Family bonds & festive tika',
    maithiliCaption: 'परिवारक स्नेह आ उल्लास',
    alt: 'Manish and family member celebrating with ceremonial tika',
  },
];

export function downloadWeddingCalendarEvent(): void {
  // 2027-02-14 11:30 AM NPT (UTC+05:45) = 05:45 UTC
  const dtStartUtc = '20270214T054500Z';
  const dtEndUtc = '20270214T164500Z';
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ManishAndKajol//WeddingInvitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:manish-kajol-wedding-20270214@janakpur`,
    `DTSTAMP:20261130T000000Z`,
    `DTSTART:${dtStartUtc}`,
    `DTEND:${dtEndUtc}`,
    'SUMMARY:Wedding of Manish Yadav & Kajol Yadav',
    `LOCATION:${WEDDING_INFO.venue}, ${WEDDING_INFO.cityLabel}, Nepal`,
    `DESCRIPTION:Shubh Vivah of मनीष यादव (son of बिकरु यादव & xyz) and Kajol Yadav (daughter of Abc & def). Venue: Party Palace Janakpur. Directions: ${WEDDING_INFO.mapsUrl}`,
    `URL:${WEDDING_INFO.mapsUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Manish_Kajol_Wedding_Janakpur.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
