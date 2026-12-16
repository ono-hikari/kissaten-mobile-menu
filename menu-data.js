/**
 * 喫茶店メニュー設定・データファイル
 * --------------------------------------------------
 * お店の名前、営業時間、Wi-Fi情報、メニュー内容や価格は
 * このファイルを書き換えるだけで簡単に更新できます。
 * 売り切れ時は soldOut: true に変更してください。
 */

window.KISSA_CONFIG = {
  shopName: {
    ja: "喫茶 琥珀堂",
    en: "KISSA KOHAKUDO"
  },
  tagline: {
    ja: "自家焙煎ネルドリップ珈琲と昔ながらの洋食・甘味",
    en: "House-roasted flannel drip coffee & retro sweets"
  },
  hours: {
    ja: "8:00 – 20:00（L.O. 19:30）／ 火曜定休",
    en: "8:00 – 20:00 (L.O. 19:30) / Closed Tue"
  },
  morningHours: {
    ja: "モーニング 8:00 – 11:00",
    en: "Morning Set 8:00 – 11:00"
  },
  wifi: {
    enabled: true,
    ssid: "Kohakudo_Guest",
    password: "coffee1978"
  },
  payments: {
    ja: ["現金", "クレジットカード", "交通系IC", "PayPay"],
    en: ["Cash", "Credit Card", "Suica / IC", "PayPay"]
  },
  notice: {
    ja: "表示価格はすべて税込です。お席でのご飲食は1ドリンク制をお願いしております。",
    en: "All prices include tax. We kindly ask for one drink order per guest."
  },
  featuredItemId: "cream-soda"
};

window.KISSA_CATEGORIES = [
  { id: "all", label: { ja: "すべて", en: "All" } },
  { id: "coffee", label: { ja: "珈琲・紅茶", en: "Coffee & Tea" } },
  { id: "soda", label: { ja: "喫茶ドリンク", en: "Retro Drinks" } },
  { id: "sweets", label: { ja: "自家製スイーツ", en: "Sweets" } },
  { id: "food", label: { ja: "軽食・モーニング", en: "Food & Morning" } }
];

window.KISSA_ALLERGENS = {
  milk: { ja: "乳", en: "Milk" },
  egg: { ja: "卵", en: "Egg" },
  wheat: { ja: "小麦", en: "Wheat" },
  soy: { ja: "大豆", en: "Soy" },
  banana: { ja: "バナナ", en: "Banana" },
  pork: { ja: "豚肉", en: "Pork" }
};

window.KISSA_ITEMS = [
  // === 珈琲・紅茶 ===
  {
    id: "kohaku-blend",
    category: "coffee",
    name: { ja: "琥珀ブレンド珈琲", en: "Kohaku House Blend" },
    description: {
      ja: "深煎り豆をネルドリップで丁寧に抽出。コクとほのかな甘みが広がる看板の一杯です。",
      en: "Rich dark-roast coffee brewed slowly through a flannel filter with a smooth finish."
    },
    price: 550,
    temps: ["hot", "ice"],
    caffeineFree: false,
    badge: { ja: "定番人気", en: "Classic" },
    allergens: [],
    icon: "coffee",
    notes: [
      { ja: "ブラック", en: "Black" },
      { ja: "ミルク・砂糖添え", en: "With milk & sugar" }
    ],
    soldOut: false
  },
  {
    id: "charcoal-iced",
    category: "coffee",
    name: { ja: "炭火焼きアイス珈琲", en: "Charcoal Iced Coffee" },
    description: {
      ja: "キンと冷えた銅マグでご提供。炭火焙煎ならではのキレのある苦味と香ばしさ。",
      en: "Served in a chilled copper mug. Crisp charcoal-roasted bitterness and aroma."
    },
    price: 580,
    temps: ["ice"],
    caffeineFree: false,
    badge: null,
    allergens: [],
    icon: "iced-coffee",
    notes: [
      { ja: "氷少なめ", en: "Less ice" },
      { ja: "ガムシロップ別添え", en: "Syrup on side" }
    ],
    soldOut: false
  },
  {
    id: "cafe-au-lait",
    category: "coffee",
    name: { ja: "二層のカフェ・オ・レ", en: "Layered Café au Lait" },
    description: {
      ja: "濃厚な低温殺菌ミルクと深煎り珈琲が織りなす、まろやかで優しい味わい。",
      en: "Velvety milk layered with dark roast espresso-strength drip coffee."
    },
    price: 620,
    temps: ["hot", "ice"],
    caffeineFree: false,
    badge: null,
    allergens: ["milk"],
    icon: "latte",
    notes: [
      { ja: "無糖", en: "Unsweetened" },
      { ja: "シロップ入り", en: "Sweetened" }
    ],
    soldOut: false
  },
  {
    id: "vienna-coffee",
    category: "coffee",
    name: { ja: "ウインナー珈琲", en: "Vienna Coffee" },
    description: {
      ja: "ほろ苦い珈琲の上に、ふんわり甘い生クリームをたっぷりと浮かべました。",
      en: "Rich black coffee topped generously with lightly sweetened whipped cream."
    },
    price: 650,
    temps: ["hot", "ice"],
    caffeineFree: false,
    badge: { ja: "おすすめ", en: "Recommended" },
    allergens: ["milk"],
    icon: "vienna",
    notes: [],
    soldOut: false
  },
  {
    id: "darjeeling-tea",
    category: "coffee",
    name: { ja: "ダージリン紅茶（ポット）", en: "Darjeeling Tea (Pot)" },
    description: {
      ja: "芳醇な香りのセカンドフラッシュ。ホットは約2杯分のポットでご用意します。",
      en: "Aromatic second-flush Darjeeling served in a pot (approx. 2 cups for hot)."
    },
    price: 580,
    temps: ["hot", "ice"],
    caffeineFree: false,
    badge: null,
    allergens: [],
    icon: "tea",
    notes: [
      { ja: "ストレート", en: "Straight" },
      { ja: "レモン", en: "With lemon" },
      { ja: "ミルク", en: "With milk" }
    ],
    soldOut: false
  },
  {
    id: "royal-milk-tea",
    category: "coffee",
    name: { ja: "煮出しロイヤルミルクティー", en: "Royal Milk Tea" },
    description: {
      ja: "アッサム茶葉を牛乳だけでじっくり煮出した、濃厚で心ほどける甘さの一杯。",
      en: "Assam tea leaves simmered slowly in whole milk for a rich, comforting taste."
    },
    price: 640,
    temps: ["hot", "ice"],
    caffeineFree: false,
    badge: null,
    allergens: ["milk"],
    icon: "latte",
    notes: [
      { ja: "シロップ別添え", en: "Syrup on side" }
    ],
    soldOut: false
  },

  // === 喫茶ドリンク ===
  {
    id: "cream-soda",
    category: "soda",
    name: { ja: "昔ながらのクリームソーダ", en: "Classic Melon Cream Soda" },
    description: {
      ja: "きらめくエメラルドのメロンソーダに、自家製バニラアイスと真っ赤なさくらんぼ。",
      en: "Sparkling emerald melon soda topped with vanilla ice cream and a maraschino cherry."
    },
    price: 720,
    temps: ["ice"],
    caffeineFree: true,
    badge: { ja: "名物 No.1", en: "Signature" },
    allergens: ["milk", "egg"],
    icon: "cream-soda",
    notes: [
      { ja: "氷少なめ", en: "Less ice" }
    ],
    soldOut: false
  },
  {
    id: "lemon-squash",
    category: "soda",
    name: { ja: "自家製レモンスカッシュ", en: "Homemade Lemon Squash" },
    description: {
      ja: "瀬戸内産レモンを丸ごと漬け込んだはちみつシロップの、爽快な生搾り炭酸。",
      en: "Refreshing sparkling soda made with honey-preserved Setouchi lemons."
    },
    price: 650,
    temps: ["ice"],
    caffeineFree: true,
    badge: null,
    allergens: [],
    icon: "lemon",
    notes: [
      { ja: "甘さ控えめ", en: "Less sweet" }
    ],
    soldOut: false
  },
  {
    id: "banana-juice",
    category: "soda",
    name: { ja: "純喫茶の濃厚バナナジュース", en: "Rich Kissaten Banana Juice" },
    description: {
      ja: "完熟バナナとミルクをミキサーで撹拌した、とろりと懐かしいやさしい甘さ。",
      en: "Creamy, nostalgic blend of ripe bananas and chilled whole milk."
    },
    price: 650,
    temps: ["ice"],
    caffeineFree: true,
    badge: null,
    allergens: ["milk", "banana"],
    icon: "banana",
    notes: [],
    soldOut: false
  },
  {
    id: "rich-cocoa",
    category: "soda",
    name: { ja: "ほろ苦バンホーテンココア", en: "Rich Van Houten Cocoa" },
    description: {
      ja: "純ココアをミルクで練り上げた濃厚な一杯。ホットには生クリームを添えて。",
      en: "Deep, velvety cocoa whisked with warm milk and topped with whipped cream."
    },
    price: 650,
    temps: ["hot", "ice"],
    caffeineFree: true,
    badge: null,
    allergens: ["milk"],
    icon: "cocoa",
    notes: [
      { ja: "生クリームなし", en: "No whipped cream" }
    ],
    soldOut: false
  },

  // === 自家製スイーツ ===
  {
    id: "firm-pudding",
    category: "sweets",
    name: { ja: "昭和の固めカスタードプリン", en: "Classic Firm Custard Pudding" },
    description: {
      ja: "卵のコクを感じるむっちり食感。ほろ苦い自家製カラメルと生クリームの王道プリン。",
      en: "Rich egg custard with a firm nostalgic texture, bittersweet caramel, and whipped cream."
    },
    price: 580,
    temps: [],
    caffeineFree: true,
    badge: { ja: "数量限定", en: "Limited" },
    allergens: ["egg", "milk"],
    icon: "pudding",
    notes: [],
    soldOut: false
  },
  {
    id: "hotcake",
    category: "sweets",
    name: { ja: "銅板焼き厚切りホットケーキ", en: "Thick Copper-Griddle Hotcakes" },
    description: {
      ja: "注文ごとに銅板で焼き上げる外サク中ふわの2段重ね。特製ホイップバターとメイプルで。",
      en: "Two thick hotcakes baked to order on a copper griddle with whipped butter & maple syrup."
    },
    price: 780,
    temps: [],
    caffeineFree: true,
    badge: { ja: "焼き時間15分", en: "Takes 15 min" },
    allergens: ["wheat", "egg", "milk"],
    icon: "hotcake",
    notes: [],
    soldOut: false
  },
  {
    id: "coffee-jelly-parfait",
    category: "sweets",
    name: { ja: "自家製珈琲ゼリーパフェ", en: "Coffee Jelly Parfait" },
    description: {
      ja: "深煎り珈琲で作ったビターなゼリーに、バニラアイスと黒蜜・ホイップを重ねました。",
      en: "Bitter dark-roast coffee jelly layered with vanilla ice cream and fresh cream."
    },
    price: 750,
    temps: [],
    caffeineFree: false,
    badge: null,
    allergens: ["milk", "egg"],
    icon: "parfait",
    notes: [],
    soldOut: false
  },
  {
    id: "cheesecake",
    category: "sweets",
    name: { ja: "濃厚ベイクドチーズケーキ", en: "Baked Cheesecake" },
    description: {
      ja: "クリームチーズとサワークリームを合わせた、珈琲と相性抜群のしっとりケーキ。",
      en: "Dense, creamy baked cheesecake with a hint of lemon—pairs wonderfully with coffee."
    },
    price: 560,
    temps: [],
    caffeineFree: true,
    badge: null,
    allergens: ["milk", "egg", "wheat"],
    icon: "cake",
    notes: [],
    soldOut: false
  },

  // === 軽食・モーニング ===
  {
    id: "morning-set",
    category: "food",
    name: { ja: "琥珀堂モーニングセット（〜11:00）", en: "Morning Set (Until 11:00)" },
    description: {
      ja: "厚切りバタートースト・ゆで卵・ミニサラダに、琥珀ブレンドまたは紅茶（Hot/Ice）付き。",
      en: "Thick buttered toast, boiled egg, mini salad, and house blend coffee or tea."
    },
    price: 650,
    temps: ["hot", "ice"],
    caffeineFree: false,
    badge: { ja: "8:00–11:00限定", en: "Morning Only" },
    allergens: ["wheat", "egg", "milk"],
    icon: "morning",
    notes: [
      { ja: "セット珈琲", en: "With Coffee" },
      { ja: "セット紅茶", en: "With Tea" },
      { ja: "ジャム追加 (+¥50)", en: "Add Strawberry Jam (+¥50)" }
    ],
    soldOut: false
  },
  {
    id: "ogura-toast",
    category: "food",
    name: { ja: "厚切り小倉バタートースト", en: "Ogura Red Bean Butter Toast" },
    description: {
      ja: "4枚切りのカリふわトーストに、北海道産小豆の粒あんと溶ける有塩バターをたっぷり。",
      en: "Thick toasted shokupan topped with Hokkaido sweet red bean paste and salted butter."
    },
    price: 550,
    temps: [],
    caffeineFree: true,
    badge: { ja: "人気", en: "Popular" },
    allergens: ["wheat", "milk"],
    icon: "toast",
    notes: [
      { ja: "ホイップ追加 (+¥100)", en: "Add Whipped Cream (+¥100)" }
    ],
    soldOut: false
  },
  {
    id: "napolitan",
    category: "food",
    name: { ja: "昔ながらの鉄板ナポリタン", en: "Classic Kissaten Napolitan" },
    description: {
      ja: "一晩寝かせたモチモチ太麺を特製ケチャップで炒めた懐かしい味。ミニサラダ付き。",
      en: "Chewy thick spaghetti stir-fried in rich tomato ketchup with sausage & peppers. With salad."
    },
    price: 920,
    temps: [],
    caffeineFree: true,
    badge: { ja: "ランチ人気", en: "Lunch Favorite" },
    allergens: ["wheat", "milk", "egg", "pork"],
    icon: "pasta",
    notes: [
      { ja: "粉チーズ・タバスコ要", en: "With Parmesan & Tabasco" },
      { ja: "大盛り (+¥180)", en: "Large Portion (+¥180)" }
    ],
    soldOut: false
  },
  {
    id: "tamago-sand",
    category: "food",
    name: { ja: "ふわふわ特製たまごサンド", en: "Fluffy Egg Sandwich" },
    description: {
      ja: "ほんのり甘い厚焼き玉子と、コクのあるゆで卵サラダの2種類をからしマヨで挟みました。",
      en: "Soft milk bread filled with warm Japanese omelet and creamy egg salad."
    },
    price: 780,
    temps: [],
    caffeineFree: true,
    badge: null,
    allergens: ["wheat", "egg", "milk"],
    icon: "sandwich",
    notes: [
      { ja: "からし抜き", en: "No mustard" }
    ],
    soldOut: false
  }
];
