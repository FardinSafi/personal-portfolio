export type Recommendation = {
  id: string
  org: string
  image: string
}

export const recommendations: Recommendation[] = [
  {
    id: 'ha',
    org: 'Hospital Authority',
    image: './assets/rec_letters/HALetterOfRecommendation.jpg',
  },
  {
    id: 'igears',
    org: 'Igears Technology',
    image: './assets/rec_letters/IGearsLetterOfRecommendation.jpg',
  },
  {
    id: 'oxbridge',
    org: 'Oxbridge Economics',
    image: './assets/rec_letters/OxbridgeEconLetterOfRecommendation.jpg',
  },
]
