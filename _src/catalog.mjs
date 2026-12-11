// The shop's catalog. Brands must match the test brands on the authorized.by environment the shop points to
// (see config.mjs); "Werkhaus" is deliberately not an authorized brand, to see how the seal behaves without one.

export const shop = {
  name: 'Werkstatt & Garten',
  legalName: 'Seal Test Shop GmbH',
  claim: 'Werkzeug, Gartentechnik und Licht - vom Fachhändler',
  street: 'Teststraße 1',
  zip: '10115',
  city: 'Berlin',
  phone: '+49 30 123456',
  email: 'service@werkstatt-garten.test',
};

export const brands = {
  nordhammer: { name: 'Nordhammer', color: '#c41e3a', symbol: '▲', authorized: true },
  gartenglueck: { name: 'Gartenglück', color: '#2e7d32', symbol: '✿', authorized: true },
  lumivolt: { name: 'Lumivolt', color: '#ffa000', symbol: '⚡', authorized: true },
  werkhaus: { name: 'Werkhaus', color: '#546e7a', symbol: '■', authorized: false },
  // on stage: the brand "lapp", a partner that made the shop a PREMIUM partner (content seal on its product pages)
  lapp: { name: 'LAPP', color: '#f39200', symbol: '⌁', authorized: true },
};

export const categories = [
  { slug: 'werkzeug', name: 'Werkzeug', intro: 'Hand- und Elektrowerkzeug für Werkstatt und Baustelle.' },
  { slug: 'garten', name: 'Garten', intro: 'Alles für Rasen, Beet und Terrasse.' },
  { slug: 'beleuchtung', name: 'Beleuchtung', intro: 'Arbeits-, Außen- und Akkuleuchten.' },
];

/**
 * markup: how the product page describes the product to machines -
 *   "jsonld" (schema.org Product, the common case), "group" (ProductGroup with variants),
 *   "microdata" (itemprop attributes), "og" (Open Graph product tags only), "none".
 */
export const products = [
  { slug: 'akku-schlagbohrschrauber-18v', category: 'werkzeug', brand: 'nordhammer', name: 'Akku-Schlagbohrschrauber 18 V', price: 149.0, oldPrice: 179.0, gtin: '400638312001', markup: 'jsonld', icon: 'drill',
    text: 'Kraftvoller Schlagbohrschrauber mit bürstenlosem Motor, 2-Gang-Getriebe und LED-Arbeitslicht. Ideal für Holz, Metall und Mauerwerk.',
    specs: { Spannung: '18 V', Drehmoment: '65 Nm', Gewicht: '1,4 kg', Lieferumfang: '2 Akkus 2,0 Ah, Ladegerät, Koffer' } },
  { slug: 'werkzeugkoffer-108-teilig', category: 'werkzeug', brand: 'nordhammer', name: 'Werkzeugkoffer 108-teilig', price: 89.9, gtin: '400638312002', markup: 'group', icon: 'case',
    variants: [{ name: 'Schwarz', gtin: '400638312012' }, { name: 'Rot', gtin: '400638312013' }],
    text: 'Robuster Koffer mit Steckschlüsseln, Bits, Zangen und Schraubendrehern aus Chrom-Vanadium-Stahl.',
    specs: { Teile: '108', Material: 'Chrom-Vanadium', Maße: '45 × 33 × 9 cm' } },
  { slug: 'zimmermannshammer-600g', category: 'werkzeug', brand: 'nordhammer', name: 'Zimmermannshammer 600 g', price: 24.95, gtin: '400638312003', markup: 'microdata', icon: 'hammer',
    text: 'Geschmiedeter Hammer mit Magnet-Nagelhalter und rutschfestem Griff.',
    specs: { Kopfgewicht: '600 g', Stiel: 'Fiberglas', Länge: '33 cm' } },
  { slug: 'rasenmaeher-akku-40cm', category: 'garten', brand: 'gartenglueck', name: 'Akku-Rasenmäher 40 cm', price: 329.0, gtin: '400638322001', markup: 'jsonld', icon: 'mower',
    text: 'Leiser Akku-Mäher für Flächen bis 400 m², mit Mulchfunktion und 50-Liter-Fangkorb.',
    specs: { Schnittbreite: '40 cm', Schnitthöhe: '25-75 mm', Fangkorb: '50 l', Akku: '36 V / 4,0 Ah' } },
  { slug: 'gartenschere-bypass', category: 'garten', brand: 'gartenglueck', name: 'Bypass-Gartenschere', price: 19.99, gtin: '400638322002', markup: 'og', icon: 'shears',
    text: 'Präzise Schere für frische Triebe bis 20 mm, mit gehärteter Klinge.',
    specs: { Schnittstärke: 'bis 20 mm', Klinge: 'Stahl, antihaftbeschichtet' } },
  { slug: 'hochbeet-holz-120', category: 'garten', brand: 'gartenglueck', name: 'Hochbeet Lärche 120 cm', price: 139.0, gtin: '400638322003', markup: 'jsonld', icon: 'bed',
    text: 'Hochbeet aus unbehandeltem Lärchenholz, mit Wühlmausgitter und Folie.',
    specs: { Maße: '120 × 60 × 80 cm', Holz: 'Lärche', Füllvolumen: '450 l' } },
  { slug: 'led-arbeitsstrahler-50w', category: 'beleuchtung', brand: 'lumivolt', name: 'LED-Arbeitsstrahler 50 W', price: 59.0, gtin: '400638332001', markup: 'jsonld', icon: 'flood',
    text: 'Heller Strahler mit 5000 Lumen, IP65 und 5 m Kabel - für Baustelle und Garage.',
    specs: { Leistung: '50 W', Lichtstrom: '5000 lm', Schutzart: 'IP65' } },
  { slug: 'solar-wegeleuchte-4er', category: 'beleuchtung', brand: 'lumivolt', name: 'Solar-Wegeleuchte, 4er-Set', price: 34.9, gtin: '400638332002', markup: 'jsonld', icon: 'lamp',
    text: 'Edelstahl-Leuchten mit Dämmerungssensor, bis zu 8 Stunden Leuchtdauer.',
    specs: { Anzahl: '4', Leuchtdauer: 'bis 8 h', Material: 'Edelstahl' } },
  { slug: 'kopflampe-akku', category: 'beleuchtung', brand: 'lumivolt', name: 'Akku-Kopflampe 400 lm', price: 27.5, gtin: '400638332003', markup: 'none', icon: 'headlamp',
    text: 'Leichte Stirnlampe mit Rotlicht, Bewegungssensor und USB-C-Ladung.',
    specs: { Lichtstrom: '400 lm', Laufzeit: 'bis 30 h', Laden: 'USB-C' } },
  { slug: 'verlaengerungskabel-10m', category: 'werkzeug', brand: 'lapp', name: 'Verlängerungskabel H07RN-F 3G1,5, 10 m', price: 34.9, gtin: '400638352001', markup: 'jsonld', icon: 'cable',
    text: 'Robustes Gummischlauchkabel für Werkstatt und Baustelle, öl- und witterungsbeständig, mit Schutzkontakt-Stecker und -Kupplung.',
    specs: { Leitung: 'H07RN-F 3G1,5', Länge: '10 m', Schutzart: 'IP44', Temperatur: '-25 bis +60 °C' } },
  { slug: 'schraubzwinge-set', category: 'werkzeug', brand: 'werkhaus', name: 'Schraubzwingen-Set 4-teilig', price: 29.9, gtin: '400638342001', markup: 'jsonld', icon: 'clamp',
    text: 'Vier Zwingen mit 150 und 300 mm Spannweite. Marke ohne Autorisierung - zum Vergleich.',
    specs: { Spannweite: '150 / 300 mm', Anzahl: '4' } },
];
