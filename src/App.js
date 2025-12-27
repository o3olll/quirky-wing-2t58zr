import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Heart,
  Copy,
  RefreshCcw,
  DollarSign,
  Briefcase,
  Activity,
  Instagram,
  Download,
  User,
} from "lucide-react";

// ==========================================
// 1. 資料庫區域 (Database)
// ==========================================

// 幸運物資料庫
const LUCKY_ITEMS = [
  "藍白拖",
  "雞排 (不切)",
  "半糖珍奶",
  "綠色乖乖",
  "茄芷袋",
  "兩百元發票",
  "悠遊卡",
  "集點貼紙",
  "平安符",
  "紅橡皮筋",
  "早餐店大冰奶",
  "路邊野花",
  "貓咪鬍鬚",
  "狗狗肉球",
  "里長面紙",
  "阿公收音機",
  "香菜",
  "九層塔",
  "全聯點數",
  "載具條碼",
  "麥當勞糖醋醬",
  "IKEA鯊魚",
  "好市多烤雞",
  "前任合照",
  "老闆假髮",
  "加班費",
  "沒中獎刮刮樂",
  "去年紅包袋",
  "衛生紙",
  "酒精噴霧",
  "粉紅口罩",
  "陰性快篩",
  "台積電零股",
  "比特幣碎屑",
  "YouBike",
  "捷運代幣",
  "外送優惠碼",
  "蝦皮免運券",
  "五月天螢光棒",
  "阿妹麥克風",
  "滿分考卷",
  "參加獎狀",
  "乖寶寶貼紙",
  "氣炸鍋",
  "大同電鍋",
  "阿嬤私房錢",
  "土地公微笑",
  "月老紅線",
  "文昌筆",
  "虎爺炸雞",
  "隔壁WiFi",
  "路人回眸",
  "茶葉蛋",
  "地瓜球",
  "臭豆腐",
  "豬血糕",
  "蚵仔煎",
  "蘋果西打",
  "維大力",
  "津津蘆筍汁",
  "溫水保溫杯",
  "路邊十塊錢",
  "原子筆",
  "剛出爐麵包",
  "半價便當",
  "免費WiFi",
];

const INFINITE_DB = {
  money: {
    label: "求財運",
    seals: [
      "清醒",
      "修煉",
      "夢醒",
      "自省",
      "當下",
      "勿貪",
      "踏實",
      "節流",
      "開源",
      "施捨",
      "知足",
      "理財",
      "赤貧",
      "窮鬼",
      "韭菜",
      "吃土",
      "月光",
      "卡奴",
      "破財",
      "暴富",
    ],
    roasts: [
      "財庫破洞，補也沒用。",
      "存款連詐騙集團都嫌少。",
      "錢不從天上掉，鳥屎才會。",
      "綠光罩頂，最嫩韭菜。",
      "土好吃嗎？亂花就要吃土。",
      "錢包裝了自動彈射裝置？",
      "不是月光，是日光族。",
      "利息養活半個銀行。",
      "水逆？錢包破洞補不完。",
      "想暴富？刑法比較快。",
      "中獎機率比雷劈低。",
      "虛擬貨幣？智商比較虛擬。",
      "錢花哪，肥肉就在哪。",
      "餘額不會自己繁殖。",
      "千手觀音也剁不完手。",
      "帳本寫滿「衝動」二字。",
      "省錢這輩子是不可能的。",
      "錢變成了喜歡的廢物。",
      "貧窮限制想像，沒限食慾。",
      "帳單是準時的情書。",
      "財富自由差兩億步。",
      "錢包比臉還乾淨。",
      "喝空氣會飽嗎？",
      "薪水只是路過。",
      "存款跟頭髮一樣少。",
    ],
    warmths: [
      "貧窮是暫時修煉，財神看著你。",
      "認清現實，積少成多。",
      "投資腦袋，穩賺不賠。",
      "股市無情，對自己好點。",
      "斷捨離，心靈富足。",
      "現金消費，錢花得慢。",
      "先求平衡，再求自由。",
      "面對債務，奪回主導。",
      "破財消災，平安是福。",
      "腳踏實地，時間複利。",
      "健康打拚，千金不換。",
      "知識是護城河。",
      "快樂是最大資產。",
      "克制是為了自由。",
      "小富由儉，積沙成塔。",
      "誠實面對，改變現狀。",
    ],
  },

  love: {
    label: "求姻緣",
    seals: [
      "隨緣",
      "自愛",
      "看開",
      "清醒",
      "慎選",
      "放下",
      "勇氣",
      "無緣",
      "孤獨",
      "暈船",
      "備胎",
      "工具",
      "渣男",
      "渣女",
      "復合",
      "脫單",
      "曖昧",
      "真愛",
      "靜心",
      "等待",
    ],
    roasts: [
      "紅線拿去織毛衣了。",
      "養貓比養人可靠。",
      "喜歡的人喜歡別人。",
      "沒人愛？你是塑膠做的？",
      "暈船掛耳鼻喉科。",
      "你是輪胎行？專當備胎。",
      "神明看你是工具人。",
      "雷達壞了專吸渣。",
      "好馬不吃回頭草。",
      "憑實力單身沒得救。",
      "曖昧受盡委屈。",
      "真愛像鬼，遇見的人少。",
      "不是單身，是隱形。",
      "滑交友軟體手抽筋。",
      "標準比聖母峰高。",
      "回論文給「哈哈」的人。",
      "戀愛腦去資源回收。",
      "他不是忙，是對你沒空。",
      "魚塘管理大師養的魚。",
      "同情不是愛情。",
      "心門鎖太緊蚊子進不去。",
      "對「普通朋友」有誤解？",
      "桃花被自己斬斷。",
      "別在垃圾堆找對象。",
    ],
    warmths: [
      "緣分不強求，自己發光。",
      "先愛自己，再愛別人。",
      "放手也是獲得。",
      "你要最愛你自己。",
      "下船吧，岸上美好。",
      "溫柔留給值得的人。",
      "找雙向奔赴的人。",
      "受傷是學會辨別。",
      "勇敢翻開新頁。",
      "主動點，緣分在細節。",
      "青春別耗在猜謎。",
      "善良熱情，愛會來。",
      "單身是升值期。",
      "欣賞不完美的人。",
      "最好的最後出現。",
      "對鏡子誇誇自己。",
    ],
  },

  work: {
    label: "問事業",
    seals: [
      "歷練",
      "看開",
      "觀心",
      "沉澱",
      "無畏",
      "扎根",
      "轉念",
      "靜心",
      "奴才",
      "社畜",
      "畫餅",
      "過勞",
      "薪水",
      "離職",
      "小人",
      "升遷",
      "學渣",
      "考試",
      "迷茫",
      "慣老闆",
    ],
    roasts: [
      "勞碌命，做得多領得少。",
      "肝在哭，老闆在笑。",
      "餅太大，小心噎死。",
      "黑眼圈掉到下巴。",
      "薪水像生理期。",
      "想離職？看存款。",
      "草船借箭？背後都箭。",
      "裁員名單有你。",
      "腦袋裝飾用的？",
      "臨時抱佛腳。",
      "不知道做啥？去睡覺。",
      "慣老闆是修煉。",
      "在出賣靈魂。",
      "點頭如搗蒜想午餐。",
      "效率跟樹懶比。",
      "公司沒把你當家人。",
      "熱情被卡紙磨光。",
      "每天週一症候群。",
      "職涯規劃是等下班。",
      "同事的鍋你背。",
      "存在感比盆栽低。",
      "加班費是傳說。",
      "履歷比臉書無聊。",
      "沒人聽你抱怨。",
      "競爭力光速下降。",
    ],
    warmths: [
      "實力累積中，記得休息。",
      "工作非全部，準時下班。",
      "機會給準備好的人。",
      "不開心就勇敢規劃。",
      "實力讓小人閉嘴。",
      "基礎扎根，專注當下。",
      "學新東西，讓自己值錢。",
      "成果為你說話。",
      "是金子總會發光。",
      "投入熱情，成為學霸。",
      "做好小事，路在腳下。",
      "別讓爛人壞心情。",
      "留時間給自己。",
      "失敗是成功養分。",
      "莫忘初衷。",
      "努力未來加倍奉還。",
    ],
  },

  health: {
    label: "問健康",
    seals: [
      "自信",
      "律己",
      "養生",
      "當下",
      "重練",
      "胖",
      "熬夜",
      "禿頭",
      "運動",
      "喝水",
      "手機",
      "放鬆",
      "呼吸",
      "睡眠",
      "飲食",
      "減糖",
      "步行",
      "護眼",
      "拉筋",
      "早起",
    ],
    roasts: [
      "基因沒救建議重練。",
      "體重雲端載不動。",
      "貓頭鷹投胎？",
      "髮際線像存款後退。",
      "健身卡長蜘蛛網。",
      "仙人掌嗎？不喝水。",
      "低頭族頸椎斷。",
      "血管流手搖飲。",
      "肝在寫遺書。",
      "肚子比胸部大。",
      "眼裡只有手機。",
      "皮膚抗議垃圾食物。",
      "肌肉退化成脂肪。",
      "明天減肥何其多。",
      "身體租來的？",
      "黑眼圈當熊貓。",
      "走路五分鐘就喘。",
      "骨頭在悲鳴。",
      "糖分過量變甜心。",
      "床上有膠水？",
    ],
    warmths: [
      "氣色好是最美化妝品。",
      "多走十分鐘路。",
      "十一點前關燈。",
      "放鬆心情，多吃黑芝麻。",
      "伸展五分鐘也好。",
      "喝水腦袋清醒。",
      "抬頭看看天空。",
      "沒健康一切空談。",
      "少糖多菜保持年輕。",
      "睡眠是最好修復。",
      "深呼吸世界美好。",
      "眼睛要好好擦亮。",
      "運動看見改變。",
      "愛自己從身體開始。",
      "善待身體夥伴。",
      "笑是長壽藥。",
    ],
  },

  default: {
    label: "問雜事",
    seals: [
      "天機",
      "無懼",
      "善念",
      "靜心",
      "上吉",
      "中吉",
      "小吉",
      "下下",
      "業障",
      "404",
      "已讀",
      "廢話",
      "天罰",
      "准奏",
      "勉強",
      "路過",
      "隨意",
      "開心",
      "平安",
      "健康",
    ],
    roasts: [
      "天機不可洩漏。",
      "長得醜想得美。",
      "業障重系統當機。",
      "神明已讀不回。",
      "小事別煩我。",
      "大膽刁民。",
      "AI看了都當機。",
      "左轉找撒旦。",
      "去年也許一樣。",
      "不想不勞而獲。",
      "智商請充值。",
      "願望被過濾。",
      "證明不是機器人。",
      "下輩子再試。",
      "違反天庭守則。",
      "排隊到3026年。",
      "走錯廟了？",
      "神明表示：呵呵。",
      "願望太普通。",
      "請繳智商稅。",
    ],
    warmths: [
      "直覺會帶路。",
      "無懼眼光，自信點。",
      "善良改運，好運在路。",
      "沒答案是最好答案。",
      "好運是你應得。",
      "盡人事聽天命。",
      "知足常樂。",
      "快樂其實很簡單。",
      "你比想像強大。",
      "微笑好運靠近。",
      "你是被愛的。",
      "別讓昨天偷走快樂。",
      "選擇善良。",
      "成長被看在眼裡。",
      "花開需要時間。",
      "過程是最美風景。",
    ],
  },
};

const WISHES_MARQUEE = [
  "中兩億威力彩",
  "老闆原地爆炸",
  "變瘦不運動",
  "拜託脫單",
  "股票不要綠",
  "不想當社畜",
  "貓咪不尿床",
  "期末考歐趴",
  "鄰居安靜點",
  "準時下班",
];

const RITUAL_TEXTS = [
  "生死簿開啟中...",
  "三太子趕路中...",
  "計算陰德值...",
  "天雷運算中...",
  "神仙開會中...",
  "掃描真心...",
  "虎爺咬錢中...",
  "觀音看限動...",
  "月老解死結...",
  "財神算卡費...",
  "文昌搖頭中...",
  "土地公泡茶...",
  "過濾業障中...",
  "連線6G天庭...",
  "請示玉皇大帝...",
];

const DEITY_COMPLAINTS = [
  "👁️ 天眼掃描：閒人勿近",
  "⚡ 警告：天雷易怒",
  "🕯️ 香油錢不足",
  "🍜 本座吃泡麵中",
  "🎲 摸兩圈忙碌中",
  "📶 6G訊號微弱",
  "💸 陰德餘額不足",
  "😴 眾神午休中",
  "🚫 嚴禁不勞而獲",
  "☁️ 祥雲塞車中",
  "🐈 吸貓中勿擾",
  "📜 系統更新中",
];

// ==========================================
// 2. 主程式 (Component)
// ==========================================

export default function App() {
  const [stage, setStage] = useState("landing");
  const [wish, setWish] = useState("");
  const [gender, setGender] = useState("secret");
  const [selectedCategory, setSelectedCategory] = useState("money");
  const [oracleRes, setOracleRes] = useState(null);
  const [loadingText, setLoadingText] = useState("連線天聽中...");
  const [deityMsg, setDeityMsg] = useState(DEITY_COMPLAINTS[0]);
  const [isSharing, setIsSharing] = useState(false);
  const resultCardRef = useRef(null);
  const [randomNumber, setRandomNumber] = useState(1);

  // 音效模擬
  const playSound = (type) => {
    console.log(`Sound: ${type}`);
  };

  // 載入截圖工具 (html2canvas)
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (stage === "input") {
      const randomMsg =
        DEITY_COMPLAINTS[Math.floor(Math.random() * DEITY_COMPLAINTS.length)];
      setDeityMsg(randomMsg);
    }
  }, [stage]);

  const handleWishSubmit = () => {
    if (!wish.trim()) return;
    playSound("thunder");
    setStage("loading");
    setRandomNumber(Math.floor(Math.random() * 100) + 1); // 1-100

    setLoadingText(
      RITUAL_TEXTS[Math.floor(Math.random() * RITUAL_TEXTS.length)]
    );

    let step = 0;
    const interval = setInterval(() => {
      setLoadingText(
        RITUAL_TEXTS[Math.floor(Math.random() * RITUAL_TEXTS.length)]
      );
      step++;
      if (step > 6) {
        clearInterval(interval);
        generateResult();
      }
    }, 700);
  };

  const generateResult = () => {
    const data = INFINITE_DB[selectedCategory] || INFINITE_DB.default;
    const randomSeal =
      data.seals[Math.floor(Math.random() * data.seals.length)];
    const randomRoast =
      data.roasts[Math.floor(Math.random() * data.roasts.length)];
    const randomWarmth =
      data.warmths[Math.floor(Math.random() * data.warmths.length)];
    const randomItem =
      LUCKY_ITEMS[Math.floor(Math.random() * LUCKY_ITEMS.length)];

    const isGold = [
      "准奏",
      "上吉",
      "暴富",
      "真愛",
      "升遷",
      "自信",
      "平安",
      "健康",
      "開心",
      "大吉",
    ].includes(randomSeal);

    let title = "信徒";
    if (gender === "male") title = "信士";
    if (gender === "female") title = "信女";

    setOracleRes({
      seal: randomSeal,
      roast: randomRoast,
      warmth: randomWarmth,
      item: randomItem,
      type: isGold ? "gold" : "normal",
      title: title,
    });

    setStage("result");
  };

  const reset = () => {
    setStage("landing");
    setWish("");
    setOracleRes(null);
  };

  const handleShareToIG = async () => {
    if (!resultCardRef.current || !window.html2canvas) {
      alert("系統暖機中，請稍後再試...");
      return;
    }

    setIsSharing(true);

    try {
      const canvas = await window.html2canvas(resultCardRef.current, {
        scale: 2,
        backgroundColor: null,
        useCORS: true,
        logging: false,
      });

      canvas.toBlob(async (blob) => {
        if (!blob) {
          setIsSharing(false);
          return;
        }

        const file = new File([blob], "madao-temple-2026.png", {
          type: "image/png",
        });

        if (
          navigator.share &&
          navigator.canShare &&
          navigator.canShare({ files: [file] })
        ) {
          try {
            await navigator.share({
              files: [file],
              title: "馬到神宮 2026",
              text: "我在馬到神宮求到了一支籤，快來看看！ #馬到神宮2026",
            });
          } catch (error) {
            console.log("分享取消或失敗", error);
          }
        } else {
          const link = document.createElement("a");
          link.download = "馬到神宮神諭.png";
          link.href = canvas.toDataURL();
          link.click();
          alert("圖片已下載！請手動上傳至 IG 限動 🧧");
        }
        setIsSharing(false);
      }, "image/png");
    } catch (err) {
      console.error("截圖失敗:", err);
      setIsSharing(false);
      alert("截圖失敗，請手動截圖分享 🙏");
    }
  };

  // 數字轉中文大寫
  const toChineseNum = (num) => {
    const chineseNums = [
      "零",
      "一",
      "二",
      "三",
      "四",
      "五",
      "六",
      "七",
      "八",
      "九",
      "十",
    ];
    if (num <= 10) return chineseNums[num];
    if (num < 20) return "十" + (num % 10 === 0 ? "" : chineseNums[num % 10]);
    if (num < 100)
      return (
        chineseNums[Math.floor(num / 10)] +
        "十" +
        (num % 10 === 0 ? "" : chineseNums[num % 10])
      );
    return "一百";
  };

  return (
    <div className="min-h-screen bg-[#080202] text-[#D4AF37] font-serif overflow-hidden relative selection:bg-[#FF3333] selection:text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@400;700;900&display=swap');
        .font-serif { font-family: 'Noto Serif TC', serif; }
        @keyframes fogMove { 0% { transform: translate3d(0, 0, 0); } 50% { transform: translate3d(-100vw, 0, 0); } 100% { transform: translate3d(0, 0, 0); } }
        .fog-bg { background: radial-gradient(circle, rgba(100,0,0,0.1) 0%, transparent 60%), linear-gradient(to top, rgba(50,0,0,0.2) 0%, transparent 100%); }
        @keyframes breathe { 0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); } 50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.1); } }
        
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 30s linear infinite; }
        
        /* 關鍵：直書模式 (統一設定) */
        .writing-vertical-rl { 
            writing-mode: vertical-rl; 
            text-orientation: upright; 
            letter-spacing: 0.1em;
        }
        
        /* 動態材質 - 保持原本的淡黃色紙張質感 */
        .paper-texture {
            background-color: #E8D0A9;
            background-image: radial-gradient(#d4b077 20%, transparent 20%), radial-gradient(#d4b077 20%, transparent 20%);
            background-size: 10px 10px;
            background-position: 0 0, 5px 5px;
            background-blend-mode: multiply;
            opacity: 0.95;
            box-shadow: inset 0 0 40px rgba(0,0,0,0.1);
        }

        /* 雙線邊框 */
        .double-border {
            border: 3px solid black;
            position: relative;
        }
        .double-border::after {
            content: '';
            position: absolute;
            top: 4px; left: 4px; right: 4px; bottom: 4px;
            border: 1px solid black;
            pointer-events: none;
        }
      `}</style>

      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute h-full w-[300vw] fog-bg opacity-40 animate-[fogMove_60s_linear_infinite]"></div>
      </div>
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(212,175,55,0.15)_0%,transparent_70%)] pointer-events-none -translate-x-1/2 -translate-y-1/2 animate-[breathe_4s_ease-in-out_infinite]"></div>

      <div className="relative z-10 container mx-auto px-4 h-screen flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {/* Landing */}
          {stage === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center w-full max-w-2xl flex flex-col items-center"
            >
              <div className="border-y border-[#333] py-1 px-4 mb-8 text-xs tracking-[0.5em] text-gray-500 uppercase">
                System Ready // 2026
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#FFD700] to-[#996515] drop-shadow-[0_0_30px_rgba(212,175,55,0.3)] mb-2 tracking-tighter">
                馬到神宮
              </h1>
              <p className="text-[#888] tracking-[5px] text-sm mb-12">
                傲嬌神明在線解惑
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStage("input")}
                className="group relative w-48 h-48 mb-16 cursor-pointer outline-none"
              >
                <div className="absolute inset-0 bg-[#FF3333] rounded-full blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                <div className="relative w-full h-full border-[3px] border-double border-[#D4AF37] rounded-full flex items-center justify-center bg-black/60 shadow-[0_0_20px_rgba(212,175,55,0.1)] group-hover:shadow-[0_0_50px_rgba(212,175,55,0.4)] transition-all duration-300">
                  <div className="flex flex-col items-center gap-2">
                    <Zap className="w-8 h-8 text-[#FF3333] animate-pulse" />
                    <span className="text-2xl font-bold tracking-widest text-[#D4AF37]">
                      連線
                      <br />
                      天庭
                    </span>
                  </div>
                </div>
              </motion.button>

              <div className="w-full overflow-hidden border-t border-[#333] bg-black/30 py-3 backdrop-blur-sm fixed bottom-0 left-0">
                <div className="flex whitespace-nowrap animate-marquee">
                  {[...WISHES_MARQUEE, ...WISHES_MARQUEE].map((w, i) => (
                    <span
                      key={i}
                      className="mx-8 text-xs text-[#00FFFF]/70 tracking-wider"
                    >
                      ★ {w}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Input */}
          {stage === "input" && (
            <motion.div
              key="input"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="w-full max-w-md flex flex-col items-center"
            >
              <motion.div
                key={deityMsg}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-[#FF3333]/30 bg-[#FF0000]/10 px-6 py-3 mb-6 rounded text-[#FF3333] text-sm tracking-wider animate-pulse border-l-4 border-l-[#FF3333] shadow-[0_0_15px_rgba(255,0,0,0.2)]"
              >
                {deityMsg}
              </motion.div>

              <div className="w-full space-y-6 mb-8">
                <div>
                  <p className="text-[#888] text-xs mb-2 tracking-widest text-center">
                    你是誰
                  </p>
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => setGender("male")}
                      className={`px-4 py-2 rounded-full border border-[#D4AF37] text-sm transition-all ${
                        gender === "male"
                          ? "bg-[#D4AF37] text-black font-bold"
                          : "bg-transparent text-[#D4AF37] hover:bg-[#D4AF37]/20"
                      }`}
                    >
                      信士 (男)
                    </button>
                    <button
                      onClick={() => setGender("female")}
                      className={`px-4 py-2 rounded-full border border-[#D4AF37] text-sm transition-all ${
                        gender === "female"
                          ? "bg-[#D4AF37] text-black font-bold"
                          : "bg-transparent text-[#D4AF37] hover:bg-[#D4AF37]/20"
                      }`}
                    >
                      信女 (女)
                    </button>
                    <button
                      onClick={() => setGender("secret")}
                      className={`px-4 py-2 rounded-full border border-[#D4AF37] text-sm transition-all ${
                        gender === "secret"
                          ? "bg-[#D4AF37] text-black font-bold"
                          : "bg-transparent text-[#D4AF37] hover:bg-[#D4AF37]/20"
                      }`}
                    >
                      不公開
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-[#888] text-xs mb-2 tracking-widest text-center">
                    求什麼
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { id: "money", icon: DollarSign, label: "求財" },
                      { id: "love", icon: Heart, label: "姻緣" },
                      { id: "work", icon: Briefcase, label: "事業" },
                      { id: "health", icon: Activity, label: "健康" },
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`flex flex-col items-center p-2 rounded-lg border transition-all ${
                          selectedCategory === cat.id
                            ? "border-[#D4AF37] bg-[#D4AF37]/20 text-white"
                            : "border-[#333] text-gray-500"
                        }`}
                      >
                        <cat.icon size={20} />{" "}
                        <span className="text-xs mt-1">{cat.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative group">
                  <input
                    type="text"
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleWishSubmit()}
                    placeholder="請輸入細節 (例：想加薪、脫單)"
                    maxLength={20}
                    className="w-full bg-transparent border-b-2 border-[#444] text-white text-center text-xl py-3 focus:border-[#D4AF37] focus:outline-none transition-all placeholder:text-[#555] placeholder:text-base"
                  />
                  <div
                    className={`text-right text-xs mt-1 ${
                      wish.length >= 20 ? "text-red-500" : "text-gray-600"
                    }`}
                  >
                    {wish.length}/20 (建議簡短)
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleWishSubmit}
                disabled={!wish.trim()}
                className={`w-24 h-24 rounded-full border-2 flex flex-col items-center justify-center bg-black transition-colors duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)]
                            ${
                              !wish.trim()
                                ? "border-gray-700 text-gray-700 cursor-not-allowed"
                                : "border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black cursor-pointer"
                            }`}
              >
                <span className="text-lg font-black writing-vertical-rl">
                  呈奏
                  <br />
                  天聽
                </span>
              </motion.button>
            </motion.div>
          )}

          {/* Loading */}
          {stage === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center"
            >
              <div className="relative w-40 h-40 mb-12">
                <div className="absolute inset-0 border border-[#D4AF37]/30 rounded-full animate-[spin_3s_linear_infinite]"></div>
                <div className="absolute inset-2 border-t-2 border-[#D4AF37] rounded-full animate-[spin_2s_linear_infinite_reverse]"></div>
                <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-[#FF3333] rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_20px_#FF0000] animate-ping"></div>
              </div>
              <motion.div
                key={loadingText}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center px-4"
              >
                <p className="text-xl text-[#D4AF37] tracking-[0.2em] font-bold">
                  {loadingText}
                </p>
                <p className="text-xs text-gray-600 mt-2 tracking-widest">
                  LOADING...
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* Result: 正統直式宮廟籤詩設計 */}
          {stage === "result" && oracleRes && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center relative w-full px-4"
            >
              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed inset-0 bg-white pointer-events-none z-50"
              />

              {/* 籤詩主體：
                      1. Flex-row-reverse: 讓第一個元素(header)在最右邊 (模擬直書的起始邊)
                      2. writing-vertical-rl: 文字直排，從右到左
                    */}
              <motion.div
                ref={resultCardRef}
                initial={{ scale: 1.2, opacity: 0, rotateY: 90 }}
                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="relative w-[320px] min-h-[580px] paper-texture double-border p-5 flex flex-row-reverse justify-between items-stretch shadow-[0_0_50px_rgba(255,215,0,0.2)]"
              >
                {/* 區域一 (最右)：廟名、籤號、吉凶 */}
                <div className="flex flex-col items-center justify-between border-l-2 border-black/80 pl-2 py-2 h-full">
                  <div
                    className="writing-vertical-rl text-3xl font-black text-black/90 tracking-widest"
                    style={{ fontFamily: "'Noto Serif TC', serif" }}
                  >
                    馬到神宮
                  </div>
                  <div className="flex flex-col items-center gap-3 my-4">
                    <div className="w-8 h-8 rounded-full border border-black flex items-center justify-center text-xs font-bold text-black bg-white/50">
                      籤
                    </div>
                    <div className="writing-vertical-rl text-lg font-bold text-black/70">
                      第{toChineseNum(randomNumber)}首
                    </div>
                  </div>
                  {/* 印章：絕對位置或彈性佈局 */}
                  <div
                    className={`w-14 h-24 border-[3px] rounded-lg flex items-center justify-center writing-vertical-rl text-2xl font-black
                                ${
                                  oracleRes.type === "gold"
                                    ? "border-[#D4AF37] text-[#D4AF37]"
                                    : "border-[#FF0000] text-[#FF0000]"
                                }
                            `}
                  >
                    {oracleRes.seal}
                  </div>
                </div>

                {/* 區域二 (中)：詩文 (主要 Roasts) */}
                <div className="flex-1 border-l border-black/20 px-3 flex items-center justify-center">
                  <div className="writing-vertical-rl text-xl font-bold text-black/90 leading-loose tracking-widest h-[80%]">
                    {oracleRes.roast}
                  </div>
                </div>

                {/* 區域三 (左)：願望、解曰、幸運物 */}
                <div className="flex flex-col justify-between border-l border-black/20 pl-2 py-2 h-full text-sm text-black/70">
                  {/* 上：願望 */}
                  <div className="writing-vertical-rl h-[30%] border-b border-black/10 pb-2">
                    <span className="font-bold text-black mb-2">求</span>
                    <span>{wish}</span>
                  </div>

                  {/* 中：解曰 (Warmth) */}
                  <div className="writing-vertical-rl h-[40%] leading-6 text-xs text-black/80 mt-2">
                    <span className="font-bold text-black mb-2">解曰</span>
                    {oracleRes.warmth}
                  </div>

                  {/* 下：幸運物 */}
                  <div className="writing-vertical-rl h-[20%] mt-2 border-t border-black/10 pt-2">
                    <span className="font-bold text-black mb-1">物</span>
                    <span className="text-[#FF0000] font-bold">
                      {oracleRes.item}
                    </span>
                  </div>
                </div>

                {/* 裝飾：底部年份 */}
                <div className="absolute bottom-2 left-2 text-[10px] text-black/40">
                  西元貳零貳陸年
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="mt-8 flex gap-4 pb-10"
              >
                <button
                  onClick={handleShareToIG}
                  disabled={isSharing}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white font-bold transition-all rounded-full hover:scale-105 active:scale-95 disabled:opacity-50 shadow-lg"
                >
                  {isSharing ? (
                    <span>法術施展中...</span>
                  ) : (
                    <>
                      <Instagram size={18} />
                      <span>分享限動</span>
                    </>
                  )}
                </button>
                <button
                  onClick={reset}
                  className="flex items-center gap-2 px-6 py-3 border border-[#333] bg-[#111] text-gray-400 hover:text-white hover:border-white transition-all rounded-full"
                >
                  <RefreshCcw size={18} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
