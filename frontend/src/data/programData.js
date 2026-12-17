export const LANGUAGES = {
  en: { code: 'en', label: 'English' },
  lang2: { code: 've', label: 'Tshivenda' },
};

export const DECEASED = {
  name: 'Ndondoleni Ndivhuho Mosehane',
  born: '14 Oct 1952',
  passed: '12 Dec 2026',
  photoUrl: '/portrait.png', // NOTEEEEEEE: Put the cutout PNG in /public
};

export const UI_TEXT = {
  en: {
    inLovingMemory: 'In loving memory of',
    continuePrompt: 'Continue to view the funeral program.',
    continueBtn: 'Continue',
    eventProgramLine1: 'Event',
    eventProgramLine2: 'Program',
    funeralOf: 'Funeral of',
    selectService: 'Select a Service',
    part1Label: 'Part 1',
    part1Title: 'Church Service',
    part2Label: 'Part 2',
    part2Title: 'Graveside Service',
    serviceHeading: 'Service',
    churchHeading: 'Church',
    gravesideHeading: 'Graveside',
    backBtn: 'Back',
    footerPrepared: 'Prepared for the Mosehane Family',
    footerBuiltBy: 'Designed and built by Tshedza Mosehane',
    footerPortfolio: 'View portfolio',
  },
  lang2: {
    inLovingMemory: 'Kha u humbula nga lufuno',
    continuePrompt: 'Bvelani phanḓa u vhona mbekanyamushumo ya mbulungo.',
    continueBtn: 'Phanḓa',
    eventProgramLine1: '',
    eventProgramLine2: '',
    funeralOf: 'Kha u humbula nga lufuno',
    selectService: 'Nangani Tshumelo',
    part1Label: 'Tshipiḓa tsha u thoma',
    part1Title: 'Tshumelo ya Kerekeni',
    part2Label: 'Tshipiḓa tsha vhuvhili',
    part2Title: 'Tshumelo ya Mavhiḓani',
    serviceHeading: 'Tshumelo ya ',
    churchHeading: 'Kerekeni',
    gravesideHeading: 'Mavhiḓani',
    backBtn: 'Humela murahu',
    footerPrepared: 'Zwo lugiselwa muṱa wa ha Mosehane',
    footerBuiltBy: 'Zwo dzudzanyiwa na u fhaṱiwa nga Tshedza Mosehane',
    footerPortfolio: 'Vhonani mishumo yanga',
  },
};

export const SERVICES = {
  church: [
    { id: 'church-opening-prayer', label: { en: 'Opening Prayer', ve: 'Thabelo ya u vula' } },
    { id: 'church-welcome', label: { en: 'Welcome | Introduction', ve: 'Marangaphanḓa' } },
    { id: 'church-hymn', label: { en: 'Hymn | Worship', ve: 'Luimbo | Thendo' } },
    { id: 'church-tributes', label: { en: 'Family Tributes', ve: 'U vhofholola' } },
    { id: 'church-obituary', label: { en: 'Obituary', ve: 'Ngudo ya Vhutshilo' } },
    { id: 'church-thanks', label: { en: 'Vote of Thanks', ve: 'Ndavhuledzo' } },
    { id: 'church-closing', label: { en: 'Closing Prayer', ve: 'Thabelo ya u vala' } },
  ],
  graveside: [
    { id: 'grave-prayer', label: { en: 'Prayer at Grave', ve: 'Thabelo ya Mavhiḓani' } },
    { id: 'grave-farewell', label: { en: 'Final Farewell', ve: 'U onesa ha u fhedzisela' } },
    { id: 'grave-closing', label: { en: 'Closing Prayer', ve: 'Thabelo ya u vala' } },
  ],
};