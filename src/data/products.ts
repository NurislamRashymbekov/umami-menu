import type { Product } from '../types'

export const products: Product[] = [
  {
    id: 1, title: 'Филадельфия', category: 'Роллы', price: 490,
    description: 'Лосось, сливочный сыр, огурец, рис и нори',
    portion: '8 шт. · 260 г', image: '/images/roll.webp', badge: 'Хит',
  },
  {
    id: 2, title: 'Рамен с курицей', category: 'Супы', price: 420,
    description: 'Куриный бульон, лапша, филе, яйцо, бамбук и зелёный лук',
    portion: '450 мл', image: '/images/ramen.webp',
  },
  {
    id: 3, title: 'Поке с тунцом', category: 'Поке', price: 510,
    description: 'Тунец, рис, авокадо, эдамаме, морковь и кунжут',
    portion: '340 г', image: '/images/poke.webp', badge: 'Новинка',
  },
  {
    id: 4, title: 'Вок с говядиной', category: 'Вок', price: 390,
    description: 'Лапша, говядина, брокколи, сладкий перец и соус чили',
    portion: '320 г', image: '/images/wok.webp', badge: 'Острое',
  },
  {
    id: 5, title: 'Гёдза с курицей', category: 'Закуски', price: 290,
    description: 'Обжаренные японские пельмени с курицей, капустой и имбирём',
    portion: '6 шт. · 180 г', image: '/images/gyoza.webp',
  },
  {
    id: 6, title: 'Калифорния', category: 'Роллы', price: 450,
    description: 'Краб, огурец, авокадо, рис, нори и икра масаго',
    portion: '8 шт. · 240 г', image: '/images/maki.webp',
  },
  {
    id: 7, title: 'Острый мисо-рамен', category: 'Супы', price: 430,
    description: 'Мисо-бульон, лапша, яйцо, зелёный лук и масло чили',
    portion: '450 мл', image: '/images/spicy.webp', badge: 'Острое',
  },
  {
    id: 8, title: 'Поке с лососем', category: 'Поке', price: 520,
    description: 'Лосось, авокадо, рис, огурец, эдамаме и водоросли нори',
    portion: '350 г', image: '/images/salmon.webp',
  },
  {
    id: 9, title: 'Соба с овощами', category: 'Вок', price: 320,
    description: 'Гречневая лапша, морковь, перец, зелень, кунжут и соус терияки',
    portion: '300 г', image: '/images/veggies.webp',
  },
  {
    id: 10, title: 'Гёдза с креветкой', category: 'Закуски', price: 350,
    description: 'Хрустящие пельмени с креветкой и сладким соусом чили',
    portion: '6 шт. · 180 г', image: '/images/shrimp.webp',
  },
  {
    id: 11, title: 'Холодный чай', category: 'Напитки', price: 150,
    description: 'Чёрный чай с лаймом, сахарным сиропом и льдом',
    portion: '350 мл', image: '/images/tea.webp',
  },
  {
    id: 12, title: 'Цитрусовый лимонад', category: 'Напитки', price: 180,
    description: 'Апельсин, лимон, лайм, свежая мята и газированная вода',
    portion: '400 мл', image: '/images/lemon.webp',
  },
]
