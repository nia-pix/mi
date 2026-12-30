// 作品データ。画像は public/works/ に置く。
// cover = 一覧の画像（4:3）、slides = 開いたときに並ぶ画像
const base = import.meta.env.BASE_URL + 'works/'
const slides = (id, n) => Array.from({ length: n }, (_, i) => `${base}${id}-${i + 1}.webp`)

const list = [
  {
    id: 'parasitebiotope',
    title: 'PARASITEBIOTOPE',
    tag: 'Data Visualization / Installation',
    line: '都市のノイズを糧に育つ、寄生の生態系。',
    video: 'https://youtu.be/D2SSK-uOlWE',
    n: 6,
  },
  {
    id: 'renature',
    title: 'Re:nature',
    tag: '3DCG',
    line: 'テクノロジーと自然は、時間の中で等しく循環する。',
    n: 3,
  },
  {
    id: 'porcelain',
    title: 'Porcelain',
    tag: 'Logo Design / Logo Motion',
    line: '儚さの中に宿る生命、失われゆく美しさ。',
    link: 'https://bunka-fashion-college-show.com/',
    n: 6,
  },
  {
    id: 'fragment-of-time',
    title: 'Fragment of Time',
    tag: 'VR / MR',
    line: '動き続けるエスカレーターで、断片を見続ける。',
    video: 'https://youtu.be/SBFcWNs7lHM',
    n: 5,
  },
  {
    id: 'the-bird-between',
    title: 'The Bird Between',
    tag: 'Installation',
    line: '近づくと逃げてしまう鳥の、一瞬を追体験する。',
    n: 3,
  },
  {
    id: 'others',
    title: 'Others',
    tag: 'Installation / Drawing / 3D / GLSL',
    line: 'そのほかの制作。',
    n: 5,
  },
]

export const works = list.map((w) => ({
  ...w,
  cover: `${base}${w.id}.webp`,
  slides: slides(w.id, w.n),
}))
