// 作品データ。ファイルは public/works/ に置く。
//  cover : 一覧に出る画像（4:3）
//  media : 開いたときに上から並ぶもの。.webp / .jpg / .png は画像、.mp4 は動画（自動再生・ループ・無音）
//  ja / en : 作品の説明
//  video / link / reels : 外部リンク（YouTube / Webサイト / Instagramリール）
const base = import.meta.env.BASE_URL + 'works/'
const seq = (id, n) => Array.from({ length: n }, (_, i) => `${id}-${i + 1}.webp`)

const list = [
  {
    id: 'parasitebiotope',
    title: 'PARASITEBIOTOPE',
    tag: 'Data Visualization / Installation',
    ja: '東京のオープンデータ（電力・天候・大気汚染・人流・交通事故）を養分に、渋谷の3D都市モデル（PLATEAU）の上で増殖する寄生生物を可視化したインスタレーション。光ではなく「都市のノイズ」を糧に育つ生態系。',
    en: "An installation that visualizes a parasite growing on a 3D model of Shibuya (PLATEAU), fed by Tokyo's open data: power use, weather, air pollution, foot traffic and accidents. A biotope that craves not light, but urban noise.",
    video: 'https://youtu.be/D2SSK-uOlWE',
    media: seq('parasitebiotope', 6),
  },
  {
    id: 'renature',
    title: 'Re:nature',
    tag: '3DCG',
    ja: '錆びたロボットとブラウン管の山を、植物が静かに覆っていく3DCG。テクノロジーと自然を対立するものではなく、時間という軸の中で等しく循環する存在として描いた。',
    en: 'A 3DCG scene in which plants quietly take over a rusted robot and a pile of old TVs. Technology and nature are shown not as opposites, but as things that circulate equally through time.',
    media: seq('renature', 3),
  },
  {
    id: 'porcelain',
    title: 'Porcelain',
    tag: 'Logo Design / Logo Motion',
    ja: '文化服装学院 文化祭ファッションショー【Un:】（2025）のロゴデザインとロゴアニメーション。陶磁器人形のイメージから、「儚さの中に宿る生命」と「失われゆく美しさ」を表現した。',
    en: 'Logo design and logo animation for the Bunka Fashion College festival show "Un:" (2025). Drawing on porcelain dolls, it expresses life within fragility and beauty that is slipping away.',
    link: 'https://bunka-fashion-college-show.com/',
    media: seq('porcelain', 4),
  },
  {
    id: 'fragment-of-time',
    title: 'Fragment of Time',
    tag: 'VR / MR',
    ja: '永遠に動き続けるエスカレーターに乗り、落ちてくる時計・文字・顔の断片を見続けるVR/MR作品。SNSのスクロールのように、「見ること」と「流れに飲み込まれること」の境界を体験する。',
    en: 'A VR/MR piece in which you ride an endless escalator as fragments of clocks, letters and faces fall toward you. Like scrolling a feed, it lets you feel the line between watching and being swept along.',
    video: 'https://youtu.be/SBFcWNs7lHM',
    media: seq('fragment-of-time', 5),
  },
  {
    id: 'the-bird-between',
    title: 'The Bird Between',
    tag: 'Installation',
    ja: '代官山 saloon で展示したインスタレーション。Kinectが鑑賞者との距離を読み取り、近づくと羽音とともに鳥が遠ざかる。現実で感じた「逃げられてしまう一瞬」を、デジタルの中で静かに追体験する。',
    en: 'An installation shown at saloon in Daikanyama. A Kinect sensor reads how close you are, and as you approach, the bird drifts away with the sound of wings: a quiet way to relive the moment something escapes you.',
    media: seq('the-bird-between', 3),
  },
  {
    id: 'touchdesigner',
    title: 'eyed',
    tag: 'Content Production / TouchDesigner',
    ja: 'アイドルグループ「eyed」のコンテンツ制作。TouchDesignerでメンバーの手の動きを読み取り、指先から伸びる線や粒子がリアルタイムに重なる映像を作った。',
    en: 'Content production for the idol group eyed. Using TouchDesigner, the members\' hand movements are tracked in real time, and lines and particles stretch from their fingertips into the image.',
    reels: ['https://www.instagram.com/reel/DhT1PWKzhIi/', 'https://www.instagram.com/reel/DhRnOsXxqWf/'],
    media: ['touchdesigner-1.mp4', 'touchdesigner-2.mp4', 'touchdesigner-3.mp4'],
  },
  {
    id: 'others',
    title: 'Others',
    tag: 'Installation / GLSL',
    ja: '明大祭 企画展（2025）で展示した参加型インスタレーション「0625」と、GLSLによるビジュアル。日常の中の“丸”を集め、複素数の回転運動として三次元空間に浮かべた。',
    en: '"0625", a participatory installation shown at the Meiji University festival (2025), and visuals made with GLSL. Circles collected from everyday life are set floating in 3D space as the rotation of complex numbers.',
    media: seq('others', 3),
  },
]

export const works = list.map((w) => ({
  ...w,
  cover: base + w.id + '.webp',
  media: w.media.map((f) => base + f),
}))
