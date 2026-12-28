/* ============================================================
   動画データ:admin.html で生成して丸ごと置き換える
   id / date / title / tour / venue / setlist / tweet / flyer
   ============================================================ */
const VIDEOS = [
  {
    id: "IZweGvieaIY",
    date: "2026-12-27",
    title: "QLIP大感謝祭",
    tour: "",
    venue: "ODYSSEY",
    setlist: ["スジャータ", "呪いのようなラブソング", "恋バナ", "眠れない夜ばっか", "いい夢みてね"],
    tweet: "https://x.com/weareqlip/status/2107033064874344466?s=46",
    flyer: "flyers/2026-12-27.jpeg"
  },
  {
    id: "IZweGvieaIY",
    date: "2026-12-27",
    title: "QLIP大感謝祭",
    tour: "",
    venue: "ODYSSEY",
    setlist: ["スジャータ", "呪いのようなラブソング", "恋バナ", "眠れない夜ばっか", "いい夢みてね"],
    tweet: "https://x.com/weareqlip/status/2107033064874344466?s=46",
    flyer: "https://github.com/sweetie-live/sweetie-live-archive/blob/main/flyers/2026-12-27.jpeg"
  },
  {
    id: "hNRQLZyJ_VI",
    date: "2026-12-19",
    title: "うめしばクロス　クリスマスマーケット",
    tour: "",
    venue: "うめしばクロス",
    setlist: ["スジャータ", "スピリチュアルにおねがい", "恋バナ", "いい夢みてね", "眠れない夜ばっか"],
    tweet: "https://x.com/sweetie_genki/status/2131608427189415984?s=46",
    flyer: "flyers/2026-12-19.jpg"
  },
  {
    id: "zeGvgzBIt3I",
    date: "2026-12-08",
    title: "Space Oddity",
    tour: "",
    venue: "梅田ODYSSEY",
    setlist: ["スジャータ", "スピリチュアルにおねがい", "恋バナ", "眠れない夜ばっか", "いい夢みてね", "だからずっとドキドキワクワク", "なみだなみだだよ", "スジャータ"],
    tweet: "https://x.com/umeda_odyssey/status/2130137296158839031?s=46",
    flyer: "flyers/2026-12-08.jpg"
  },
  {
    id: "Npa5sShGQck",
    date: "2026-10-12",
    title: "堺FANDANGO 7周年記念",
    tour: "",
    venue: "堺FANDANGO",
    setlist: ["スジャータ", "だからずっとドキドキワクワク", "恋バナ", "スピリチュアルにおねがい", "いい夢みてね", "なみだなみだだよ", "スジャータ"],
    tweet: "https://x.com/sweetie_genki/status/2099354888857846028?s=46",
    flyer: "flyers/2026-10-12.jpg"
  },
  {
    id: "tM-pX15dV0o",
    date: "2026-10-08",
    title: "ぷかぷかプール",
    tour: "",
    venue: "歌う魚",
    setlist: ["スジャータ", "だからずっとドキドキワクワク", "恋バナ", "スピリチュアルにおねがい", "クソ冬", "いい夢みてね", "なみだなみだだよ", "スジャータ"],
    tweet: "https://x.com/utausakana0901/status/2097293880349675950?s=46",
    flyer: "flyers/2026-10-08.jpg"
  },
  {
    id: "-A5-RTr7QMU",
    date: "2026-09-20",
    title: "風立つ、かもめ、あさひの献立2026",
    tour: "風立つ、かもめ、あさひの献立2026",
    venue: "",
    setlist: ["スジャータ", "恋バナ", "スピリチュアルにおねがい", "だからずっとドキドキワクワク", "いい夢みてね", "なみだなみだだよ"],
    tweet: "https://x.com/kondate_fes/status/2079159817311314415?s=46",
    flyer: "flyers/2026-09-20.jpg"
  },
  {
    id: "V1yQQn88NaA",
    date: "2026-09-04",
    title: "ODYSSEY 1歳お誕生日会",
    tour: "",
    venue: "梅田LIVE SPACE ODYSSEY",
    setlist: ["スジャータ", "せぴあがふえてく", "いい夢みてね"],
    tweet: "https://x.com/umeda_odyssey/status/2090997391130300850?s=46",
    flyer: "flyers/2026-09-04.jpg"
  },
  {
    id: "bUhmeWKAhBw",
    date: "2026-08-22",
    title: "箕面の森の音楽会",
    tour: "",
    venue: "箕面公園",
    setlist: ["スジャータ", "だからずっとドキドキワクワク", "恋バナ", "スピリチュアルにおねがい", "いい夢みてね", "なみだなみだだよ", "スジャータ"],
    tweet: "https://x.com/sweetie_genki/status/2090730589469233215?s=46",
    flyer: "flyers/2026-08-22.jpeg"
  },
  {
    id: "o-zAlZrS6EU",
    date: "2026-07-31",
    title: "「おなじ街」谷町4丁目BAR TONE8.0+BASEMENT GALLERY",
    tour: "",
    venue: "谷町4丁目BAR TONE8.0",
    setlist: ["キュンとして道づれ", "エンドレス♡パフェガール", "かけおちさせてよっ！", "恋の暴走機関車666", "天使to悪魔", "俗世捨て捨て倶楽部"],
    tweet: "https://x.com/kakeochigokko/status/2062128111693816082?s=46",
    flyer: "flyers/2026-07-31.jpeg"
  },
  {
    id: "qnuBuRXWd6w",
    date: "2026-06-20",
    title: "やまぴーpre.「アイス将軍vol.15」",
    tour: "",
    venue: "八王子Match Vox",
    setlist: ["だからずっとドキドキワクワク", "ミックスソフトクリーム", "スジャータ", "恋バナ", "いい夢みてね", "スピリチュアルにおねがい", "なみだなみだだよ"],
    tweet: "https://x.com/sweetie_genki/status/2048060985173586291",
    flyer: "flyers/2026-06-20.jpg"
  },
  {
    id: "6dWBbJJGURU",
    date: "2026-06-04",
    title: "Etranger “Kishibe” Release TOUR 2026",
    tour: "",
    venue: "堺FANDANGO",
    setlist: ["スジャータ", "だからずっとドキドキワクワク", "スジャータ", "恋バナ", "なみだなみだだよ", "いい夢みてね"],
    tweet: "https://x.com/fandango_sakai/status/2061752948821221690",
    flyer: "flyers/2026-06-04.jpg"
  }
];
