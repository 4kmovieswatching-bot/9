// Multi-destination circuits. Only the suggested ORDER of places is given.
// Distances, travel times and number of days are intentionally left out (Verification Pending).
export const circuits = [
  {
    id: 'saurashtra-darshan',
    title: { gu: 'સૌરાષ્ટ્ર: દ્વારકા – સોમનાથ – ગીર', en: 'Saurashtra: Dwarka – Somnath – Gir' },
    summary: {
      gu: 'દ્વારકા (ચાર ધામ), સોમનાથ (પ્રથમ જ્યોતિર્લિંગ) અને ગીર નેશનલ પાર્કને એક પ્રવાસમાં જોડતો સૂચિત ક્રમ.',
      en: 'A suggested order combining Dwarka (Char Dham), Somnath (first Jyotirlinga) and Gir National Park in one trip.',
    },
    stops: ['dwarka', 'somnath', 'gir-national-park'],
  },
  {
    id: 'dang-hills',
    title: { gu: 'ડાંગ: સાપુતારા – ગીરા ધોધ', en: 'Dang: Saputara – Gira Waterfall' },
    summary: {
      gu: 'સાપુતારા હિલ સ્ટેશન સાથે ડાંગ જિલ્લાનો ગીરા ધોધ (મોસમી ધોધ, વરસાદ પછી જોવા જેવો).',
      en: 'Saputara hill station with Gira Waterfall in Dang district (a seasonal waterfall, best seen after the rains).',
    },
    stops: ['saputara', 'gira-waterfall'],
  },
  {
    id: 'surat-valsad-coast',
    title: { gu: 'દક્ષિણ ગુજરાત કિનારો: ડુમસ – તિથલ', en: 'South Gujarat coast: Dumas – Tithal' },
    summary: {
      gu: 'સુરત નજીકનો ડુમસ બીચ અને વલસાડનો તિથલ બીચ એક જ પ્રવાસમાં.',
      en: 'Dumas Beach near Surat and Tithal Beach in Valsad in one trip.',
    },
    stops: ['dumas-beach', 'tithal-beach'],
  },
];
