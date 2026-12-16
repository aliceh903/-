/**
 * THE CLASSICAL OPUS - Piano Repertoire Archive
 * 包含 12 位古典鋼琴大師典藏、AI 意象畫廊與 Spotify 曲目自動播放整合
 */
const MAESTROS = [
  {
    id: "chopin",
    era: "Romanticism",
    filterEra: "Romantic",
    nameEn: "FRÉDÉRIC CHOPIN",
    subtitleZh: "鋼琴詩人 · 蕭邦",
    years: "1810 – 1849",
    quote: "「簡約是成熟的最終形式；在歷經一切繁複之後，藝術回歸於極致的純粹。」",
    bio: "將浪漫主義鋼琴表現力推至詩意巔峰的大師。其作品深刻融合了夜曲的細緻織體、馬厝卡舞曲的鄉愁，以及練習曲中革命性的觸鍵哲學。",
    masterpieces: [
      {
        title: "Ballade No. 1 in G minor",
        titleZh: "G 小調第一號敘事曲",
        opus: "OP. 23",
        spotifyTrackId: "5oYJMKqtSgGGcvF1sSf7oZ",
        moods: ["激昂澎湃", "詩意冥想"],
        story: "蕭邦在異鄉聽聞波蘭起義失敗後，將對祖國的深切思念與悲壯史詩化為音符，受詩人密茨凱維奇作品啟發，開創了器樂『敘事曲』這一全新體裁。",
        listeningFocus: "從開頭如說書人緩緩揭開序幕的宣敘調，到中段璀璨輝煌的華爾滋舞動，最終迎來排山倒海般的戲劇性急板尾聲。",
        artStyle: "波蘭秋夜星火浪漫油畫",
        artPrompt: "Sweeping autumn wind over golden birch trees beneath a dramatic moonlit sky, expressive Romantic oil painting, obsidian and gold palette",
        palette: ["#151214", "#6e472b", "#e8be6b"],
        artworkUrl: ""
      },
      {
        title: "Nocturne in C-sharp minor",
        titleZh: "升 C 小調夜曲（遺作）",
        opus: "OP. POSTH.",
        spotifyTrackId: "2zME8Ujxngrh4HUc2RSf80",
        moods: ["深夜放鬆", "詩意冥想", "優雅浪漫"],
        story: "蕭邦於一八三〇年離開祖國前夕獻給姊姊路德維卡的作品，旋律如泣如訴、純淨哀婉，在電影《戰地琴人》中成為撫慰靈魂的永恆象徵。",
        listeningFocus: "聆聽開頭靜謐而深沉的和弦序奏後，右手緩緩唱出的微苦旋律，以及結尾處如晶瑩淚珠般輕盈滑落的音階。",
        artStyle: "巴黎燭光沙龍浪漫油畫",
        artPrompt: "Intimate 19th century Parisian candlelit salon with moonlight through tall French windows, melancholic Romantic oil painting",
        palette: ["#10141f", "#334766", "#e6c98a"],
        artworkUrl: ""
      },
      {
        title: 'Polonaise "Heroic" in A-flat major',
        titleZh: "降 A 大調波蘭舞曲《英雄》",
        opus: "OP. 53",
        spotifyTrackId: "4Phjc732ZJc6In2gHETidu",
        moods: ["激昂澎湃"],
        story: "蕭邦對祖國波蘭昔日榮光的壯麗禮讚，全曲充滿騎士般的驕傲、尊嚴與不可撼動的英雄氣概。",
        listeningFocus: "中段左手持續不斷的八度音型宛如千軍萬馬的鐵蹄聲由遠而近，氣勢磅礴令人熱血沸騰。",
        artStyle: "金輝凱旋史詩油畫",
        artPrompt: "Majestic golden sunbeams breaking over dramatic storm clouds, heroic 19th century Romantic oil painting, deep navy and gold",
        palette: ["#14131c", "#6e5026", "#f5d47a"],
        artworkUrl: ""
      },
      {
        title: "Piano Concerto No. 1 in E minor",
        titleZh: "E 小調第一號鋼琴協奏曲（第二樂章：浪漫曲）",
        opus: "OP. 11",
        spotifyTrackId: "0nFiXjQUmqZJnskf6nKi70",
        moods: ["優雅浪漫", "詩意冥想"],
        story: "二十歲告別華沙前的青春鉅作，蕭邦形容第二樂章『浪漫曲』宛如在春日溫柔月光下，回望心中最珍視的初戀記憶。",
        listeningFocus: "第二樂章弦樂加上弱音器營造出如夢似幻的銀色薄霧，鋼琴則在其中唱出無比純真深情的夜曲旋律。",
        artStyle: "春日月光花園浪漫油畫",
        artPrompt: "Soft silver moonlight over a quiet spring garden in Warsaw, delicate Romantic oil painting, ethereal glow",
        palette: ["#121621", "#3b4f6e", "#ebd296"],
        artworkUrl: ""
      }
    ]
  },
  {
    id: "bach",
    era: "Baroque",
    filterEra: "Baroque",
    nameEn: "J.S. BACH",
    subtitleZh: "西方音樂之父 · 約翰·塞巴斯蒂安·巴赫",
    years: "1685 – 1750",
    quote: "「鍵盤演奏並不困難，你只需在正確的時間按下正確的琴鍵，樂器自己就會演奏。」",
    bio: "巴洛克時期複音音樂與對位法的最高峰。巴赫以《平均律鋼琴曲集》確立了十二平均律的現代調律基礎，作品兼具建築般的嚴謹幾何秩序與深沉靈性。",
    masterpieces: [
      {
        title: "The Well-Tempered Clavier, Book I",
        titleZh: "《平均律鋼琴曲集》第一冊（C 大調前奏曲）",
        opus: "BWV 846",
        spotifyTrackId: "1C18pX8E3N07nYunN1TH7G",
        moods: ["深夜放鬆", "詩意冥想"],
        story: "包含全部二十四個大小調的前奏曲與賦格，開篇 C 大調前奏曲以純淨的分解和弦如晨光穿透教堂彩繪玻璃般撫慰人心。",
        listeningFocus: "專注於每一小節和聲的緩慢推移，感受雙手如同水波漣漪般均勻流淌的共鳴。",
        artStyle: "巴洛克金色教堂光影油畫",
        artPrompt: "Baroque cathedral stained glass light rays illuminating an antique harpsichord, golden chiaroscuro oil painting",
        palette: ["#15131c", "#7c5828", "#e5c17b"],
        artworkUrl: ""
      },
      {
        title: "Goldberg Variations (Aria)",
        titleZh: "《郭德堡變奏曲》詠嘆調",
        opus: "BWV 988",
        spotifyTrackId: "5bu9A6uphPWg39RC3ZKeku",
        moods: ["深夜放鬆", "詩意冥想"],
        story: "以一首安詳的薩拉班德詠嘆調為核心展開三十段變奏，最終再次回歸最初的詠嘆調，象徵生命的圓滿循環。",
        listeningFocus: "留意低音聲部穩健的下行旋律線，以及高音部如珍珠般細膩的裝飾音。",
        artStyle: "巴洛克燭光幾何手稿畫",
        artPrompt: "Candlelit Baroque study with golden musical manuscripts and celestial geometry, Rembrandt lighting",
        palette: ["#111319", "#5c4928", "#d4af37"],
        artworkUrl: ""
      },
      {
        title: "Italian Concerto in F major",
        titleZh: "F 大調《義大利協奏曲》",
        opus: "BWV 971",
        spotifyTrackId: "3p25lOYTwUfbxGxopnNy6s",
        moods: ["明朗輕快", "優雅浪漫"],
        story: "僅以單台雙層鍵盤模擬管弦樂團與獨奏的協奏對比，明朗輝煌、充滿義大利陽光朝氣。",
        listeningFocus: "第一樂章強音合奏與輕巧獨奏段落之間的鮮明對話，展現極致的節奏活力。",
        artStyle: "巴洛克陽光宮廷壁畫",
        artPrompt: "Sunlit Baroque Italian courtyard with golden marble columns, classical oil painting, joyful atmosphere",
        palette: ["#1b1815", "#9c6d2e", "#f5d78e"],
        artworkUrl: ""
      }
    ]
  },
  {
    id: "beethoven",
    era: "Classical / Romantic",
    filterEra: "Classical",
    nameEn: "LUDWIG VAN BEETHOVEN",
    subtitleZh: "樂聖 · 路德維希·范·貝多芬",
    years: "1770 – 1827",
    quote: "「我要扼住命運的咽喉，它絕不能使我完全屈服。」",
    bio: "集維也納古典樂派之大成，同時開闢浪漫主義道路的音樂巨匠。三十二首鋼琴奏鳴曲大幅拓展鋼琴音域與情感深度，將人類對命運的抗爭熔鑄於琴鍵之中。",
    masterpieces: [
      {
        title: 'Piano Sonata No. 14 "Moonlight"',
        titleZh: "升 C 小調第 14 號鋼琴奏鳴曲《月光》",
        opus: "OP. 27, NO. 2",
        spotifyTrackId: "3ilnnpmMMpp863r2X0EHQK",
        moods: ["深夜放鬆", "詩意冥想", "激昂澎湃"],
        story: "德國詩人雷爾施塔布形容首樂章『宛如瑞士琉森湖月光下搖曳的小船』，第三樂章則化為電閃雷鳴般的激情風暴。",
        listeningFocus: "第一樂章感受右手持續不斷的溫柔三連音與左手深沉低音，體驗靜謐月夜的冥想感。",
        artStyle: "琉森湖銀月夜色油畫",
        artPrompt: "Silver moonlight shimmering across a tranquil Alpine lake surrounded by dark pine mountains, Romantic oil painting",
        palette: ["#0b111c", "#263b59", "#dce6f2"],
        artworkUrl: ""
      },
      {
        title: 'Piano Sonata No. 8 "Pathétique"',
        titleZh: "C 小調第 8 號鋼琴奏鳴曲《悲愴》",
        opus: "OP. 13",
        spotifyTrackId: "1BODUrT21FF2DTkmhmXYxG",
        moods: ["激昂澎湃", "優雅浪漫"],
        story: "創作於貝多芬剛察覺聽力衰退之際，以極具戲劇性的重擊和弦開啟全曲，第二樂章則寫下無比溫暖崇高的歌唱旋律。",
        listeningFocus: "第二樂章〈如歌的慢板〉猶如大提琴般的溫暖音色，是撫慰人心靈的經典樂段。",
        artStyle: "浪漫英雄暮光油畫",
        artPrompt: "Golden sunset piercing through dramatic dark clouds over rugged cliffs, Romantic oil painting",
        palette: ["#171214", "#6e432c", "#e8bd6b"],
        artworkUrl: ""
      },
      {
        title: 'Piano Concerto No. 5 "Emperor"',
        titleZh: "降 E 大調第 5 號鋼琴協奏曲《皇帝》",
        opus: "OP. 73",
        spotifyTrackId: "29MPCaJXtOFrsaG8ZnYfOQ",
        moods: ["激昂澎湃"],
        story: "一八〇九年維也納遭圍困砲轟期間完成，貝多芬在戰火聲中寫下這部光芒萬丈、氣勢磅礴的王者之作。",
        listeningFocus: "第二樂章如聖詠般寧靜崇高，接續終樂章凱旋慶典般的輝煌舞動。",
        artStyle: "金輝凱旋交響油畫",
        artPrompt: "Majestic golden sunbeams breaking over a grand neoclassical colonnade, heroic Romantic oil painting",
        palette: ["#12151f", "#5e4b26", "#f5d47a"],
        artworkUrl: ""
      }
    ]
  },
  {
    id: "debussy",
    era: "Impressionism",
    filterEra: "Impressionism",
    nameEn: "CLAUDE DEBUSSY",
    subtitleZh: "法國印象樂派奠基者 · 德布西",
    years: "1862 – 1918",
    quote: "「音樂是色彩與律動的時間藝術，它應該讓人聽見風吹過樹葉與海浪的微光。」",
    bio: "深受印象派畫家莫內與象徵派詩人啟發，打破傳統大小調功能束縛，善用全音階、五聲音階與精微的延音踏板共振，在鋼琴上渲染出如水墨光影般的色彩。",
    masterpieces: [
      {
        title: "Clair de lune (Suite bergamasque)",
        titleZh: "《貝加馬斯克組曲》第三樂章〈月光〉",
        opus: "L. 75",
        spotifyTrackId: "3rEAgj9UEBhYeUOC4wrF0Z",
        moods: ["深夜放鬆", "詩意冥想", "優雅浪漫"],
        story: "靈感取自象徵派詩人魏爾倫同名詩作《月光》，透過精妙的延音踏板控制，讓和弦在空氣中融合為銀藍色月光薄霧。",
        listeningFocus: "聆聽開頭溫柔下降的三度音程與極弱觸鍵，感受音符失去節拍邊界後的漂浮感。",
        artStyle: "印象派夜色水彩光影畫",
        artPrompt: "Impressionist watercolor painting of silver-blue moonlight reflecting on a misty lily pond at night, Monet inspired",
        palette: ["#0c1524", "#274a6e", "#b8d8eb"],
        artworkUrl: ""
      },
      {
        title: "La fille aux cheveux de lin",
        titleZh: "《前奏曲》第一冊〈亞麻色頭髮的少女〉",
        opus: "L. 117, NO. 8",
        spotifyTrackId: "06dYnp6fvKBDu1mlCYZVRJ",
        moods: ["優雅浪漫", "詩意冥想", "深夜放鬆"],
        story: "以簡潔的五聲音階與透明和聲，勾勒出清晨坐在苜蓿花叢中的純真少女剪影，純淨無瑕。",
        listeningFocus: "單純如民謠般的獨奏旋律逐漸融入溫暖平行和弦，彷彿清晨第一道陽光灑落草地。",
        artStyle: "印象派晨光粉彩風景畫",
        artPrompt: "Impressionist pastel painting of a sunlit meadow with golden wildflowers and soft morning haze",
        palette: ["#161a1e", "#526b66", "#ebd698"],
        artworkUrl: ""
      },
      {
        title: "Jardins sous la pluie (Estampes)",
        titleZh: "《版畫》第三首〈雨中花園〉",
        opus: "L. 100, NO. 3",
        spotifyTrackId: "382j5Cc3nYQWAolNqtrE9V",
        moods: ["明朗輕快", "詩意冥想"],
        story: "以晶瑩剔透的快速音群模擬夏日陣雨灑落巴黎庭園樹葉的靈動聲響，巧妙隱藏兩首法國古老童謠。",
        listeningFocus: "感受高音區輕巧靈動的雨滴聲響，以及雨過天晴後陽光穿透雲層時的明亮和弦。",
        artStyle: "印象派雨後庭園水彩畫",
        artPrompt: "Impressionist watercolor of a lush Parisian garden after summer rain, glistening raindrops and golden sunbeams",
        palette: ["#101c1c", "#2d5c58", "#d4e3a3"],
        artworkUrl: ""
      }
    ]
  },
  {
    id: "mozart",
    era: "Classical",
    filterEra: "Classical",
    nameEn: "W.A. MOZART",
    subtitleZh: "維也納古典樂派典範 · 莫札特",
    years: "1756 – 1791",
    quote: "「音樂不在音符之中，而在音符之間的靜默裡。」",
    bio: "西方音樂史公認的曠世奇才。莫札特的鋼琴奏鳴曲與協奏曲確立了古典主義平衡純淨的美學典範，歌唱性極強的旋律之下，蘊藏細膩入微的戲劇靈魂。",
    masterpieces: [
      {
        title: 'Piano Sonata No. 11 "Alla Turca"',
        titleZh: "A 大調第 11 號鋼琴奏鳴曲（附〈土耳其進行曲〉）",
        opus: "K. 331",
        spotifyTrackId: "6iTdKMuUmoKOgYPc0KI4Go",
        moods: ["明朗輕快", "優雅浪漫"],
        story: "以溫柔如搖籃曲的主題變奏曲開場，並以風靡全世界的〈土耳其進行曲〉華麗收尾，充滿宮廷歡騰氣息。",
        listeningFocus: "終樂章左手模擬土耳其軍樂隊的大鼓與鈸聲，右手則是晶瑩剔透的短倚音裝飾。",
        artStyle: "洛可可金箔宮廷沙龍畫",
        artPrompt: "Rococo golden salon with candlelight and ornate musical motifs, bright ivory and warm gold palette",
        palette: ["#1c1714", "#8f6934", "#f7dfa1"],
        artworkUrl: ""
      },
      {
        title: "Piano Concerto No. 20 in D minor",
        titleZh: "D 小調第 20 號鋼琴協奏曲",
        opus: "K. 466",
        spotifyTrackId: "7HSs4srn1qnZhh7WRWBVOk",
        moods: ["激昂澎湃", "詩意冥想"],
        story: "莫札特少數以小調創作的鋼琴協奏曲，充滿狂飆突進般的戲劇張力，深受貝多芬推崇並為其撰寫華彩樂段。",
        listeningFocus: "感受緊湊急促的節奏張力與鋼琴獨奏和管弦樂團之間的戲劇對話。",
        artStyle: "暴風夜維也納劇院油畫",
        artPrompt: "Dramatic moonlight breaking through dark storm clouds over classical Vienna rooftops, chiaroscuro oil painting",
        palette: ["#101218", "#353f54", "#d4af37"],
        artworkUrl: ""
      },
      {
        title: "Fantasia in C minor",
        titleZh: "C 小調鋼琴幻想曲",
        opus: "K. 475",
        spotifyTrackId: "2ycQcWzhsOGbU6vJ44W4xk",
        moods: ["深夜放鬆", "詩意冥想"],
        story: "擺脫嚴格曲式束縛的自由即興結晶，如同在深夜獨自一人對著星空的內心獨白。",
        listeningFocus: "感受樂曲在靜謐沉思與突然爆發的激情之間自由切換。",
        artStyle: "星夜燭影古典油畫",
        artPrompt: "Solitary candle flame beside an open grand piano under a starry midnight window, classical oil painting",
        palette: ["#0d1017", "#2c3852", "#e0be72"],
        artworkUrl: ""
      }
    ]
  },
  {
    id: "haydn",
    era: "Classical",
    filterEra: "Classical",
    nameEn: "JOSEPH HAYDN",
    subtitleZh: "維也納古典樂派奠基人 · 海頓",
    years: "1732 – 1809",
    quote: "「我與世隔絕，沒有人能干擾或折磨我，因此我不得不變得原創。」",
    bio: "維也納古典樂派的第一位代表人物與器樂主調創始人。海頓將奏鳴曲式從鋼琴發展至弦樂重奏與交響曲，音樂風格幽默、明快且富含超脫的抒情色彩。",
    masterpieces: [
      {
        title: "Piano Sonata in E-flat major",
        titleZh: "降 E 大調第 52 號鋼琴奏鳴曲",
        opus: "HOB. XVI:52",
        spotifyTrackId: "0h5k7XNIg57qfULPWzFDyZ",
        moods: ["激昂澎湃", "明朗輕快"],
        story: "受英國新型大鋼琴渾厚音色啟發而寫的晚期巔峰鉅作，被譽為『交響曲規模的鋼琴奏鳴曲』。",
        listeningFocus: "第一樂章開頭莊嚴輝煌的厚實和弦極具震撼力，展現古典奏鳴曲式的嚴謹活力。",
        artStyle: "古典主義金色交響殿堂畫",
        artPrompt: "Grand 18th century Viennese concert hall bathed in golden chandelier light, classical architectural symmetry",
        palette: ["#1a1612", "#7a582b", "#f0cf85"],
        artworkUrl: ""
      },
      {
        title: "Variations in F minor",
        titleZh: "F 小調鋼琴變奏曲",
        opus: "HOB. XVII:6",
        spotifyTrackId: "08BIJHk1ca8UCA31iDeeUY",
        moods: ["詩意冥想", "深夜放鬆"],
        story: "雙主題交替變奏傑作，深刻流露海頓晚年內斂而真摯的哲思與溫柔慰藉。",
        listeningFocus: "聆聽小調沉思與大調溫暖交替出現時的細膩情感變化。",
        artStyle: "古典暮色田園油畫",
        artPrompt: "Misty Austrian countryside at twilight with soft golden clouds, classical landscape oil painting",
        palette: ["#15171e", "#464d5e", "#cbb07a"],
        artworkUrl: ""
      }
    ]
  },
  {
    id: "schubert",
    era: "Romantic",
    filterEra: "Romantic",
    nameEn: "FRANZ SCHUBERT",
    subtitleZh: "歌曲之王 · 法蘭茲·舒伯特",
    years: "1797 – 1828",
    quote: "「世上沒有人能真正理解另一個人的悲傷，也沒有人能真正理解另一個人的喜悅。」",
    bio: "生於維也納，極度崇拜貝多芬。其鋼琴即興曲、音樂瞬間與《流浪者幻想曲》以如歌的旋律線條與朦朧的和聲色彩，寫盡浪漫主義的孤獨與深情。",
    masterpieces: [
      {
        title: "Impromptu in G-flat major",
        titleZh: "降 G 大調即興曲",
        opus: "D. 899, NO. 3",
        spotifyTrackId: "0nqsAmiXHOL7AR087vWnmc",
        moods: ["深夜放鬆", "優雅浪漫", "詩意冥想"],
        story: "沒有任何戲劇衝突，只有無盡的溫柔、寬恕與如歌劇女高音般綿長的歌唱線條。",
        listeningFocus: "右手小指唱出長線條主旋律，同時內聲部撥動如微風拂過水面的伴奏音型。",
        artStyle: "維也納薄霧湖畔水彩油畫",
        artPrompt: "Soft golden mist drifting over a quiet river at dusk, lyrical Romantic watercolor and oil blend",
        palette: ["#141720", "#4e5d73", "#e6c98a"],
        artworkUrl: ""
      },
      {
        title: 'Fantasy in C major "Wanderer"',
        titleZh: "C 大調《流浪者幻想曲》",
        opus: "D. 760 / OP. 15",
        spotifyTrackId: "3x7anO4bZVBafVf7RqRBCr",
        moods: ["激昂澎湃"],
        story: "四個樂章無間斷相連並貫穿同一核心動機，寫盡漂泊天涯的壯闊與熱情。",
        listeningFocus: "聆聽慢板變奏樂章中深沉如詩的流浪者主題，感受浪漫派孤獨旅人的心境。",
        artStyle: "浪漫主義雲海行者油畫",
        artPrompt: "Lone wanderer gazing at golden clouds above misty mountain peaks, Caspar David Friedrich style oil painting",
        palette: ["#13161f", "#45536b", "#e3be74"],
        artworkUrl: ""
      }
    ]
  },
  {
    id: "liszt",
    era: "Romantic",
    filterEra: "Romantic",
    nameEn: "FRANZ LISZT",
    subtitleZh: "鋼琴之王 · 法蘭茲·李斯特",
    years: "1811 – 1886",
    quote: "「琴鍵是我的世界，在八十八個黑白鍵之間，蘊藏著整個宇宙的管弦樂團。」",
    bio: "師承車爾尼，將鋼琴演奏技巧推向無與倫比的巔峰，首創現代『鋼琴獨奏會』與背譜演出形式，在鋼琴上創造出媲美管弦樂團的輝煌音色。",
    masterpieces: [
      {
        title: "Liebesträume No. 3",
        titleZh: "《愛之夢》第三首（降 A 大調夜曲）",
        opus: "S. 541, NO. 3",
        spotifyTrackId: "5ZBTynkGBcomqz4q3tf2LA",
        moods: ["優雅浪漫", "深夜放鬆"],
        story: "由藝術歌曲改編而成，如歌的旋律在華麗琶音烘托下綻放熾熱深情。",
        listeningFocus: "中音區醇厚如大提琴般的主旋律緩緩浮現，攀升至燦爛華彩後歸於寧靜。",
        artStyle: "星夜金輝浪漫主義油畫",
        artPrompt: "Golden starlight cascading over a tranquil nocturnal garden with roses and marble fountain, Romantic oil painting",
        palette: ["#15121c", "#5e4361", "#f0cf85"],
        artworkUrl: ""
      },
      {
        title: "Sonata in B minor",
        titleZh: "B 小調鋼琴奏鳴曲",
        opus: "S. 178",
        spotifyTrackId: "7jCzqR24dPv6VJNyBqVMK7",
        moods: ["激昂澎湃", "詩意冥想"],
        story: "單樂章宏偉結構融合主題變形手法，探討人性掙扎與救贖的哲學史詩。",
        listeningFocus: "全曲由三個短小動機千變萬化發展而成，展現交響詩般的戲劇張力。",
        artStyle: "浮士德星辰暗夜油畫",
        artPrompt: "Dramatic chiaroscuro light piercing dark Gothic arches, philosophical Romantic oil painting",
        palette: ["#111017", "#4f3b54", "#e3be74"],
        artworkUrl: ""
      }
    ]
  },
  {
    id: "robertschumann",
    era: "Romantic",
    filterEra: "Romantic",
    nameEn: "ROBERT SCHUMANN",
    subtitleZh: "德國浪漫詩意靈魂 · 羅伯特·舒曼",
    years: "1810 – 1856",
    quote: "「向人心靈深處送去光明，這便是藝術家的使命。」",
    bio: "十九世紀上半葉德國浪漫主義代表人物，創辦《新音樂雜誌》並將文學想像融入極具詩意的鋼琴性格小品套曲之中。",
    masterpieces: [
      {
        title: "Träumerei (Kinderszenen)",
        titleZh: "《兒時情景》第七首〈夢幻曲〉",
        opus: "OP. 15, NO. 7",
        spotifyTrackId: "6HDCGFtM93FnwyEP7t7QfA",
        moods: ["深夜放鬆", "優雅浪漫", "詩意冥想"],
        story: "成人在安靜時刻對童年純真時光的溫柔回望，旋律純淨溫柔、深入人心。",
        listeningFocus: "旋律線條如同一道緩緩升起又溫柔落下的金色弧線，每次轉調都帶著甜蜜懷舊。",
        artStyle: "德國浪漫主義金色暮光油畫",
        artPrompt: "Warm golden afternoon light streaming through an old German library window onto vintage sheet music",
        palette: ["#191512", "#6e5332", "#f2d694"],
        artworkUrl: ""
      },
      {
        title: "Fantasie in C major",
        titleZh: "C 大調幻想曲",
        opus: "OP. 17",
        spotifyTrackId: "5Rv5iKvwNRrfi0VeGZ6Q7x",
        moods: ["激昂澎湃", "優雅浪漫"],
        story: "熱戀克拉拉期間寫下的深情宣言，首樂章隱藏著貝多芬《致遠方的愛人》旋律密碼。",
        listeningFocus: "第一樂章熱烈奔放的浪潮之後，尾聲轉入無比溫柔的慢板。",
        artStyle: "星空玫瑰浪漫主義油畫",
        artPrompt: "Deep twilight sky over a quiet Rhineland castle with golden starlight, German Romanticism oil painting",
        palette: ["#12131c", "#3e4663", "#e3be74"],
        artworkUrl: ""
      }
    ]
  },
  {
    id: "claraschumann",
    era: "Romantic",
    filterEra: "Romantic",
    nameEn: "CLARA SCHUMANN",
    subtitleZh: "十九世紀鋼琴女皇 · 克拉拉·舒曼",
    years: "1819 – 1896",
    quote: "「有那麼一刻，我覺得自己擁有創造力，那時我便忘卻了世間一切煩憂。」",
    bio: "傑出的德國女鋼琴家與作曲家，十一歲即成為聞名歐洲的音樂神童，首創背譜演奏現代音樂會傳統，作品高貴典雅且充滿堅韌詩意。",
    masterpieces: [
      {
        title: "Three Romances, No. 2",
titleZh: "三首浪漫曲第二首（G 小調）",
opus: "OP. 11, NO. 2",
        spotifyTrackId: "7cy55GfNoYvTsGAIQ1VLUE",
        moods: ["優雅浪漫", "深夜放鬆"],
        story: "巴黎巡演期間創作的詩意小品，將對羅伯特的思念與女性音樂家的獨立精神融入旋律。",
        listeningFocus: "聆聽如夜曲般深情的歌唱旋律，感受德國浪漫派沙龍音樂的典雅氣質。",
        artStyle: "維也納金色沙龍肖像風景畫",
        artPrompt: "Refined 19th century European music room with a grand piano and golden evening light, Romantic oil painting",
        palette: ["#181317", "#63434d", "#ebd094"],
        artworkUrl: ""
      },
      {
        title: "Piano Concerto in A minor",
        titleZh: "A 小調鋼琴協奏曲",
        opus: "OP. 7",
        spotifyTrackId: "58E38lTcz9hkMhA2Suwijn",
        moods: ["激昂澎湃", "優雅浪漫"],
        story: "十四歲起創作的驚人之作，由孟德爾頌指揮首演，第二樂章以大提琴與鋼琴深情二重奏貫穿。",
        listeningFocus: "聆聽鋼琴與弦樂團之間充滿戲劇張力與詩意的對話。",
        artStyle: "金色聚光燈音樂廳油畫",
        artPrompt: "Warm golden spotlight illuminating a grand piano on a classical stage, velvet and gold aesthetic",
        palette: ["#141217", "#6e4e2a", "#f2cf80"],
        artworkUrl: ""
      }
    ]
  },
  {
    id: "scarlatti",
    era: "Baroque",
    filterEra: "Baroque",
    nameEn: "DOMENICO SCARLATTI",
    subtitleZh: "現代鍵盤技巧先驅 · 斯卡拉蒂",
    years: "1685 – 1757",
    quote: "「大自然賦予我十根手指，我便要讓每一根手指在鍵盤上自由飛舞。」",
    bio: "長年服務於西班牙與葡萄牙宮廷的鍵盤大師，創作五百五十五首單樂章鍵盤奏鳴曲，大膽運用雙手交叉與快速同音輪指。",
    masterpieces: [
      {
        title: "Keyboard Sonata in D minor",
        titleZh: "D 小調鍵盤奏鳴曲",
        opus: "K. 141 / L. 422",
        spotifyTrackId: "31evikehnsdrRj2fGWYEkG",
        moods: ["激昂澎湃", "明朗輕快"],
        story: "受西班牙佛朗明哥吉他節奏啟發，以疾風驟雨般的快速同音輪指展現驚人鍵盤爆發力。",
        listeningFocus: "聆聽開頭精準熱烈的同音反覆音型，感受鋼琴模擬吉他掃弦的打擊感。",
        artStyle: "西班牙巴洛克熾金狂想畫",
        artPrompt: "Dramatic Spanish Baroque palace terrace at dusk, golden sparks and swirling crimson silk",
        palette: ["#1a1014", "#8a3228", "#e8b85c"],
        artworkUrl: ""
      },
      {
        title: "Keyboard Sonata in E major",
        titleZh: "E 大調鍵盤奏鳴曲",
        opus: "K. 380 / L. 23",
        spotifyTrackId: "1OKtT11Vp0ufJdSYBrMTgf",
        moods: ["優雅浪漫", "明朗輕快"],
        story: "宛如一場從遠方緩緩走近又漸行漸遠的皇室狩獵號角隊伍，充滿貴族從容與幽默。",
        listeningFocus: "留意高音聲部模仿法國號與鐘聲的清脆五度音程。",
        artStyle: "宮廷金色晨曦風景畫",
        artPrompt: "Elegant 18th century European royal garden at sunrise, golden mist over manicured hedges",
        palette: ["#13191d", "#4f6d6a", "#e6c785"],
        artworkUrl: ""
      }
    ]
  },
  {
    id: "czerny",
    era: "Classical",
    filterEra: "Classical",
    nameEn: "CARL CZERNY",
    subtitleZh: "貝多芬嫡傳弟子 · 卡爾·車爾尼",
    years: "1791 – 1857",
    quote: "「唯有透過清晰、均勻且富有歌唱性的指尖訓練，技巧才能化為詩意。」",
    bio: "貝多芬最得意的學生並培養出李斯特等一代宗師，一生寫下無數鋼琴練習曲，在貝多芬時代與現代鋼琴演奏之間架起橋樑。",
    masterpieces: [
      {
        title: "The School of Velocity",
        titleZh: "《鋼琴流暢練習曲》",
        opus: "OP. 299",
        spotifyTrackId: "0TGNZpanbsWD3aU4XEsu1B",
        moods: ["明朗輕快"],
        story: "將維也納古典樂派的清晰觸鍵哲學濃縮於四十首練習曲中，讓快速音符如珍珠般均勻晶瑩。",
        listeningFocus: "留意快速音階跑動中隱藏的旋律骨架與輕盈呼吸感。",
        artStyle: "古典琴鍵光影素描畫",
        artPrompt: "Close-up artistic painting of grand piano keys bathed in warm golden afternoon light",
        palette: ["#171512", "#6b5636", "#ebd197"],
        artworkUrl: ""
      },
      {
        title: "The Art of Finger Dexterity",
        titleZh: "《手指靈巧練習曲》",
        opus: "OP. 740",
        spotifyTrackId: "6LHbCsU3Xh1nlQ2kWwCtgJ",
        moods: ["激昂澎湃", "明朗輕快"],
        story: "針對高階演奏技術設計的五十首音樂會級練習曲，為浪漫派炫技鋪路。",
        listeningFocus: "感受左右手高速交錯與華麗琶音所織就的璀璨音響流。",
        artStyle: "金箔音流抽象古典畫",
        artPrompt: "Swirling golden ribbons of light dancing over dark mahogany wood, dynamic classical artistry",
        palette: ["#141216", "#7a5329", "#f2c96d"],
        artworkUrl: ""
      }
    ]
  }
];

// =========================================
// 狀態管理 (State)
// =========================================

function parseSpotifyCSV(text) {
  const rows = [];
  let row = [], field = "", quoted = false;

  text = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (ch === '"') {
      if (quoted && text[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        quoted = !quoted;
      }
    } else if (ch === "," && !quoted) {
      row.push(field);
      field = "";
    } else if ((ch === "\n" || ch === "\r") && !quoted) {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some(v => v !== "")) rows.push(row);
      row = [];
    } else {
      field += ch;
    }
  }

  if (quoted) throw new Error("CSV 引號不完整");
  if (field !== "" || row.length) {
    row.push(field);
    rows.push(row);
  }

  const [headers, ...data] = rows;
  if (!headers ||
      !["composer", "title", "id"].every(h => headers.includes(h))) {
    throw new Error("CSV 欄位不完整");
  }

  return data.map((values, index) => {
    if (values.length !== headers.length) {
      throw new Error(`CSV 第 ${index + 2} 列格式錯誤`);
    }
    return Object.fromEntries(
      headers.map((h, i) => [h, values[i]])
    );
  });
}

async function loadSpotifyTracksFromCSV() {
  // 防止 CSV 載入失敗時誤用舊 ID
  MAESTROS.forEach(maestro => {
    maestro.masterpieces.forEach(work => {
      work.spotifyTrackId = "";
    });
  });

  const response = await fetch("./spotify-tracks.csv", {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`無法讀取 CSV：HTTP ${response.status}`);
  }

  const tracks = parseSpotifyCSV(await response.text());
  const findKey = (composer, title) =>
    `${composer.trim().toUpperCase()}|${title.trim().toUpperCase()}`;

  const lookup = new Map();
  for (const track of tracks) {
    const key = findKey(track.composer, track.title);
    if (lookup.has(key)) {
      throw new Error(`CSV 重複作品：${key}`);
    }
    lookup.set(key, track);
  }

  let matched = 0;
  for (const maestro of MAESTROS) {
    for (const work of maestro.masterpieces) {
      let title = work.title;

      // 目前網站原始曲名與修正版 CSV 不一致
      if (maestro.id === "claraschumann" &&
          work.title === "Three Romances") {
        title = "Three Romances, No. 2";
      }

      const track = lookup.get(findKey(maestro.nameEn, title));
      if (!track) {
        throw new Error(`CSV 找不到：${maestro.nameEn} / ${title}`);
      }

      if (!/^[A-Za-z0-9]{22}$/.test(track.id)) {
        throw new Error(`Spotify ID 不合法：${title}`);
      }

      work.spotifyTrackId = track.id;
      matched++;
    }
  }

  if (matched !== tracks.length) {
    throw new Error(`曲目數量不符：網站 ${matched}，CSV ${tracks.length}`);
  }

  console.log(`Spotify CSV 載入成功：${matched} 首`);
}

let currentEra = "All";
let selectedMaestroId = "chopin";
let activeMood = null;
let lastFocusedElement = null;

// Spotify IFrame API 控制器狀態
let spotifyIframeApi = null;
let spotifyEmbedController = null;
let pendingSpotifyTrackId = null;
let isSpotifyReady = false;

window.onSpotifyIframeApiReady = (IFrameAPI) => {
  spotifyIframeApi = IFrameAPI;
  if (pendingSpotifyTrackId) {
    loadAndPlaySpotifyTrack(pendingSpotifyTrackId);
  }
};

// =========================================
// DOM 元素參照
// =========================================
const showcaseContent = document.getElementById("showcase-content");
const maestroEraEl = document.getElementById("maestro-era");
const maestroYearsEl = document.getElementById("maestro-years");
const maestroEnTitleEl = document.getElementById("maestro-name-en");
const maestroSubtitleEl = document.getElementById("maestro-subtitle");
const maestroQuoteEl = document.getElementById("maestro-quote");
const maestroBioEl = document.getElementById("maestro-bio");
const masterpiecesListEl = document.getElementById("masterpieces-list");

const maestroGridEl = document.getElementById("maestro-grid");
const maestroTabpanel = document.getElementById("maestro-tabpanel");
const eraPills = document.querySelectorAll(".era-pill");

const toggleMoodBarBtn = document.getElementById("toggle-mood-bar-btn");
const moodCuratorPanel = document.getElementById("mood-curator-panel");
const moodPills = document.querySelectorAll(".mood-pill");
const moodResultsArea = document.getElementById("mood-results-area");
const moodResultsGrid = document.getElementById("mood-results-grid");

// Modal & Spotify DOM
const artworkModal = document.getElementById("artwork-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalArtworkImgSlot = document.getElementById("modal-artwork-img-slot");
const modalArtworkCanvas = document.getElementById("modal-artwork-canvas");
const modalArtStyleBadge = document.getElementById("modal-art-style-badge");
const modalArtPrompt = document.getElementById("modal-art-prompt");
const copyPromptBtn = document.getElementById("copy-prompt-btn");
const modalEraLabel = document.getElementById("modal-era-label");
const modalOpusLabel = document.getElementById("modal-opus-label");
const modalWorkTitle = document.getElementById("modal-work-title");
const modalComposerSub = document.getElementById("modal-composer-sub");
const modalMoodPills = document.getElementById("modal-mood-pills");
const modalStoryText = document.getElementById("modal-story-text");
const modalListeningText = document.getElementById("modal-listening-text");

const spotifyPlayerBox = document.getElementById("spotify-player-box");
const spotifyEmbedMount = document.getElementById("spotify-embed-mount");
const spotifyExternalLink = document.getElementById("spotify-external-link");
const spotifyUnverifiedNotice = document.getElementById("spotify-unverified-notice");

// =========================================
// 工具函式
// =========================================
function clearMountChildren(el) {
  if (!el) return;
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
}

function isValidSpotifyTrackId(trackId) {
  return typeof trackId === "string" && /^[A-Za-z0-9]{22}$/.test(trackId.trim());
}

// =========================================
// Spotify 自動播放控制核心
// =========================================
function loadAndPlaySpotifyTrack(rawTrackId) {
  const trackId = (rawTrackId || "").trim();

  if (!isValidSpotifyTrackId(trackId)) {
    pauseSpotifyPlayback();
    pendingSpotifyTrackId = null;
    spotifyPlayerBox.classList.add("hidden");
    spotifyUnverifiedNotice.classList.remove("hidden");
    return;
  }

  spotifyUnverifiedNotice.classList.add("hidden");
  spotifyPlayerBox.classList.remove("hidden");

  const spotifyUri = `spotify:track:${trackId}`;
  const webUrl = `https://open.spotify.com/track/${trackId}`;
  spotifyExternalLink.href = webUrl;

  // 若 Spotify IFrame API 尚未載入完成，先暫存待播 ID 並掛載標準嵌入式播放器
  if (!spotifyIframeApi) {
    pendingSpotifyTrackId = trackId;
    clearMountChildren(spotifyEmbedMount);

    const fallbackIframe = document.createElement("iframe");
    fallbackIframe.src = `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`;
    fallbackIframe.width = "100%";
    fallbackIframe.height = "80";
    fallbackIframe.style.border = "0";
    fallbackIframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    fallbackIframe.loading = "eager";
    fallbackIframe.title = "Spotify Classical Track Player";
    spotifyEmbedMount.appendChild(fallbackIframe);
    return;
  }

  // 若已建立官方 EmbedController，先暫停上一首再載入新曲目並觸發自動播放
  if (spotifyEmbedController) {
    pendingSpotifyTrackId = null;
    pauseSpotifyPlayback();
    spotifyEmbedController.loadEntity(spotifyUri);
    if (isSpotifyReady) {
      window.setTimeout(() => {
        try {
          spotifyEmbedController.play();
        } catch (err) {
          // 瀏覽器自動播放策略備援
        }
      }, 250);
    }
    return;
  }

  // 首次初始化官方 Spotify EmbedController（先清空可能殘留的備援 iframe）
  pendingSpotifyTrackId = null;
  clearMountChildren(spotifyEmbedMount);

  const targetDiv = document.createElement("div");
  spotifyEmbedMount.appendChild(targetDiv);

  const options = {
    uri: spotifyUri,
    width: "100%",
    height: 80,
    theme: "dark"
  };

  spotifyIframeApi.createController(targetDiv, options, (controller) => {
    spotifyEmbedController = controller;
    controller.addListener("ready", () => {
      isSpotifyReady = true;
      try {
        controller.play();
      } catch (err) {
        // 瀏覽器政策阻擋時維持待機狀態
      }
    });
  });
}

function pauseSpotifyPlayback() {
  if (spotifyEmbedController && isSpotifyReady) {
    try {
      spotifyEmbedController.pause();
    } catch (err) {
      // 忽略尚未開始播放的暫停呼叫
    }
  }
}

// =========================================
// AI 樂曲意象畫廊渲染引擎
// =========================================
function paintProceduralArt(canvas, work, filterEra) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const [cDark, cMid, cAccent] = work.palette || ["#0d111a", "#3a4a63", "#d4af37"];

  ctx.clearRect(0, 0, w, h);

  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, cDark);
  bgGrad.addColorStop(0.55, cMid);
  bgGrad.addColorStop(1, cDark);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  let seed = 0;
  for (let i = 0; i < work.title.length; i++) {
    seed = (seed * 31 + work.title.charCodeAt(i)) % 100000;
  }
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  if (filterEra === "Impressionism") {
    for (let i = 0; i < 36; i++) {
      const rx = rand() * w;
      const ry = rand() * h;
      const radius = 35 + rand() * 85;
      const g = ctx.createRadialGradient(rx, ry, 2, rx, ry, radius);
      g.addColorStop(0, `${cAccent}33`);
      g.addColorStop(0.6, `${cMid}22`);
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(rx, ry, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = `${cAccent}44`;
    ctx.lineWidth = 1.2;
    for (let y = h * 0.55; y < h * 0.92; y += 9) {
      ctx.beginPath();
      const span = 40 + rand() * 140;
      const startX = w * 0.5 - span * 0.5 + (rand() - 0.5) * 60;
      ctx.moveTo(startX, y);
      ctx.lineTo(startX + span, y);
      ctx.stroke();
    }
  } else if (filterEra === "Romantic") {
    const sunX = w * (0.3 + rand() * 0.4);
    const sunY = h * (0.28 + rand() * 0.2);
    const halo = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 220);
    halo.addColorStop(0, `${cAccent}88`);
    halo.addColorStop(0.45, `${cMid}44`);
    halo.addColorStop(1, "transparent");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 220, 0, Math.PI * 2);
    ctx.fill();

    for (let layer = 0; layer < 3; layer++) {
      ctx.fillStyle = layer === 2 ? `${cDark}ee` : `${cDark}99`;
      ctx.beginPath();
      ctx.moveTo(0, h);
      const baseH = h * (0.62 + layer * 0.1);
      for (let x = 0; x <= w; x += 28) {
        const peak = Math.sin(x * 0.012 + layer * 2 + rand()) * (28 - layer * 5);
        ctx.lineTo(x, baseH + peak);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = `${cAccent}bb`;
    for (let s = 0; s < 45; s++) {
      ctx.beginPath();
      ctx.arc(rand() * w, rand() * h * 0.6, 0.8 + rand() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    const beam = ctx.createLinearGradient(w * 0.2, 0, w * 0.8, h);
    beam.addColorStop(0, `${cAccent}55`);
    beam.addColorStop(0.5, `${cAccent}18`);
    beam.addColorStop(1, "transparent");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(w * 0.15, 0);
    ctx.lineTo(w * 0.55, 0);
    ctx.lineTo(w * 0.95, h);
    ctx.lineTo(w * 0.35, h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = `${cAccent}38`;
    ctx.lineWidth = 1.2;
    for (let r = 65; r <= 210; r += 35) {
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.52, r, Math.PI, 0);
      ctx.stroke();
    }
  }

  ctx.strokeStyle = "rgba(247, 231, 190, 0.14)";
  ctx.lineWidth = 1;
  const staffTop = h * 0.72;
  for (let line = 0; line < 5; line++) {
    ctx.beginPath();
    ctx.moveTo(28, staffTop + line * 6);
    ctx.lineTo(w - 28, staffTop + line * 6);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(247, 231, 190, 0.22)";
  ctx.font = 'italic 44px "Cormorant Garamond", serif';
  ctx.fillText("𝄞", 38, staffTop + 26);

  const vignette = ctx.createRadialGradient(w / 2, h / 2, w * 0.28, w / 2, h / 2, w * 0.65);
  vignette.addColorStop(0, "transparent");
  vignette.addColorStop(1, "rgba(8, 10, 14, 0.72)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);
}

function openArtworkModal(maestro, work) {
  lastFocusedElement = document.activeElement;

  modalEraLabel.textContent = maestro.era;
  modalOpusLabel.textContent = work.opus;
  modalWorkTitle.textContent = work.title;
  modalComposerSub.textContent = `${work.titleZh} · ${maestro.subtitleZh}`;
  modalArtStyleBadge.textContent = `✦ ${work.artStyle}`;
  modalArtPrompt.textContent = work.artPrompt;
  modalStoryText.textContent = work.story;
  modalListeningText.textContent = work.listeningFocus;

  clearMountChildren(modalMoodPills);
  (work.moods || []).forEach((mood) => {
    const span = document.createElement("span");
    span.className = "modal-mood-tag";
    span.textContent = `#${mood}`;
    modalMoodPills.appendChild(span);
  });

  clearMountChildren(modalArtworkImgSlot);
  if (work.artworkUrl && work.artworkUrl.trim() !== "") {
    const img = document.createElement("img");
    img.className = "artwork-img";
    img.src = work.artworkUrl.trim();
    img.alt = `${maestro.nameEn} - ${work.title}`;
    modalArtworkImgSlot.appendChild(img);
    modalArtworkImgSlot.classList.remove("hidden");
    modalArtworkCanvas.classList.add("hidden");
  } else {
    modalArtworkImgSlot.classList.add("hidden");
    modalArtworkCanvas.classList.remove("hidden");
    paintProceduralArt(modalArtworkCanvas, work, maestro.filterEra);
  }

  // 載入並自動播放該曲目對應的 Spotify 音軌
  loadAndPlaySpotifyTrack(work.spotifyTrackId);

  copyPromptBtn.textContent = "複製提示詞";
  artworkModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  modalCloseBtn.focus();
}

function closeArtworkModal() {
  pauseSpotifyPlayback();
  artworkModal.classList.add("hidden");
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

modalCloseBtn.addEventListener("click", closeArtworkModal);
artworkModal.addEventListener("click", (e) => {
  if (e.target === artworkModal) closeArtworkModal();
});

document.addEventListener("keydown", (e) => {
  if (artworkModal.classList.contains("hidden")) return;

  if (e.key === "Escape") {
    closeArtworkModal();
    return;
  }

  if (e.key === "Tab") {
    const focusable = artworkModal.querySelectorAll(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

copyPromptBtn.addEventListener("click", () => {
  const text = modalArtPrompt.textContent;
  if (!text) return;

  const markCopied = () => {
    copyPromptBtn.textContent = "已複製 ✓";
    window.setTimeout(() => {
      copyPromptBtn.textContent = "複製提示詞";
    }, 1800);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(markCopied).catch(() => {
      fallbackCopyText(text, markCopied);
    });
  } else {
    fallbackCopyText(text, markCopied);
  }
});

function fallbackCopyText(text, onSuccess) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    onSuccess();
  } catch (err) {
    // 忽略不支援剪貼簿之環境
  }
  document.body.removeChild(textarea);
}

// =========================================
// 今日心情 / 聆聽情境推薦邏輯
// =========================================
toggleMoodBarBtn.addEventListener("click", () => {
  const isHidden = moodCuratorPanel.classList.contains("hidden");
  moodCuratorPanel.classList.toggle("hidden", !isHidden);
  toggleMoodBarBtn.setAttribute("aria-expanded", String(isHidden));
});

function renderMoodRecommendations(mood) {
  clearMountChildren(moodResultsGrid);

  const matched = [];
  MAESTROS.forEach((maestro) => {
    maestro.masterpieces.forEach((work) => {
      if (work.moods && work.moods.includes(mood)) {
        matched.push({ maestro, work });
      }
    });
  });

  matched.forEach(({ maestro, work }) => {
    const card = document.createElement("article");
    card.className = "mood-rec-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");

    const top = document.createElement("div");
    top.className = "rec-top";
    const comp = document.createElement("span");
    comp.textContent = maestro.nameEn;
    const opus = document.createElement("span");
    opus.textContent = work.opus;
    top.appendChild(comp);
    top.appendChild(opus);

    const title = document.createElement("div");
    title.className = "rec-title";
    title.textContent = work.title;

    const sub = document.createElement("div");
    sub.className = "rec-sub";
    sub.textContent = `${work.titleZh} · 點擊賞析與播放 ↗`;

    card.appendChild(top);
    card.appendChild(title);
    card.appendChild(sub);

    const handleOpen = () => {
      if (selectedMaestroId !== maestro.id) {
        selectedMaestroId = maestro.id;
        if (currentEra !== "All" && currentEra !== maestro.filterEra) {
          currentEra = "All";
          eraPills.forEach((p) => {
            const isAll = p.getAttribute("data-era") === "All";
            p.classList.toggle("active", isAll);
            p.setAttribute("aria-selected", String(isAll));
          });
          if (maestroTabpanel) {
            maestroTabpanel.setAttribute("aria-labelledby", "tab-all");
          }
        }
        renderShowcase(maestro, false);
        renderGallery();
      }
      openArtworkModal(maestro, work);
    };

    card.addEventListener("click", handleOpen);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleOpen();
      }
    });

    moodResultsGrid.appendChild(card);
  });

  moodResultsArea.classList.remove("hidden");
}

moodPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const mood = pill.getAttribute("data-mood");
    if (!mood) return;

    if (activeMood === mood) {
      activeMood = null;
      pill.classList.remove("active");
      pill.setAttribute("aria-pressed", "false");
      moodResultsArea.classList.add("hidden");
      return;
    }

    activeMood = mood;
    moodPills.forEach((p) => {
      const selected = p === pill;
      p.classList.toggle("active", selected);
      p.setAttribute("aria-pressed", String(selected));
    });

    renderMoodRecommendations(mood);
  });
});

// =========================================
// 左側主展區渲染 (Showcase)
// =========================================
function renderShowcase(maestro, animate = true) {
  if (!maestro) return;

  const updateDOM = () => {
    maestroEraEl.textContent = maestro.era;
    maestroYearsEl.textContent = maestro.years;
    maestroEnTitleEl.textContent = maestro.nameEn;
    maestroSubtitleEl.textContent = maestro.subtitleZh;
    maestroQuoteEl.textContent = maestro.quote;
    maestroBioEl.textContent = maestro.bio;

    clearMountChildren(masterpiecesListEl);

    maestro.masterpieces.forEach((work) => {
      const li = document.createElement("li");
      li.className = "masterpiece-row";
      li.setAttribute("tabindex", "0");
      li.setAttribute("role", "button");
      li.setAttribute("aria-label", `開啟 ${work.title} 意象賞析並播放音樂`);

      const nameSpan = document.createElement("span");
      nameSpan.className = "work-name-text";
      nameSpan.textContent = work.title;

      const opusSpan = document.createElement("span");
      opusSpan.className = "work-opus-text";
      opusSpan.textContent = work.opus;

      li.appendChild(nameSpan);
      li.appendChild(opusSpan);

      li.addEventListener("click", () => openArtworkModal(maestro, work));
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openArtworkModal(maestro, work);
        }
      });

      masterpiecesListEl.appendChild(li);
    });
  };

  if (!animate) {
    updateDOM();
    return;
  }

  showcaseContent.classList.add("is-transitioning");
  window.setTimeout(() => {
    updateDOM();
    showcaseContent.classList.remove("is-transitioning");
  }, 220);
}

// =========================================
// 右側畫廊渲染與樂派篩選
// =========================================
function renderGallery() {
  const filtered =
    currentEra === "All"
      ? MAESTROS
      : MAESTROS.filter((m) => m.filterEra === currentEra);

  const stillVisible = filtered.some((m) => m.id === selectedMaestroId);
  if (!stillVisible && filtered.length > 0) {
    selectedMaestroId = filtered[0].id;
    renderShowcase(filtered[0], true);
  }

  clearMountChildren(maestroGridEl);

  filtered.forEach((maestro) => {
    const isSelected = maestro.id === selectedMaestroId;

    const card = document.createElement("li");
    card.className = isSelected ? "maestro-card selected" : "maestro-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-current", isSelected ? "true" : "false");
    card.setAttribute("aria-label", `${maestro.nameEn} - ${maestro.era}`);

    const enName = document.createElement("h3");
    enName.className = "card-en-name";
    enName.textContent = maestro.nameEn;

    const eraSub = document.createElement("div");
    eraSub.className = "card-era-sub";
    eraSub.textContent = maestro.era;

    card.appendChild(enName);
    card.appendChild(eraSub);

    const selectAction = () => {
      if (selectedMaestroId === maestro.id) return;
      selectedMaestroId = maestro.id;
      renderShowcase(maestro, true);
      updateGallerySelectionUI();
    };

    card.addEventListener("click", selectAction);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectAction();
      }
    });

    maestroGridEl.appendChild(card);
  });
}

function updateGallerySelectionUI() {
  const cards = maestroGridEl.querySelectorAll(".maestro-card");
  const filtered =
    currentEra === "All"
      ? MAESTROS
      : MAESTROS.filter((m) => m.filterEra === currentEra);

  cards.forEach((card, idx) => {
    const maestro = filtered[idx];
    if (!maestro) return;
    const isSelected = maestro.id === selectedMaestroId;
    card.classList.toggle("selected", isSelected);
    card.setAttribute("aria-current", isSelected ? "true" : "false");
  });
}

eraPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const targetEra = pill.getAttribute("data-era");
    if (!targetEra || targetEra === currentEra) return;

    currentEra = targetEra;
    eraPills.forEach((p) => {
      const active = p === pill;
      p.classList.toggle("active", active);
      p.setAttribute("aria-selected", String(active));
    });

    if (maestroTabpanel && pill.id) {
      maestroTabpanel.setAttribute("aria-labelledby", pill.id);
    }

    renderGallery();
  });
});

// =========================================
// 純原生 JavaScript Canvas 泛音音符背景
// =========================================
(function initFloatingNotesCanvas() {
  const canvas = document.getElementById("notes-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const SYMBOLS = ["♩", "♪", "♫", "♬", "𝄞", "𝄢", "♯", "♭"];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let animationFrameId = null;

  function createParticle(randomY = true) {
    return {
      symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 30 + Math.random() * 60,
      size: 16 + Math.random() * 18,
      speedY: 0.25 + Math.random() * 0.45,
      driftAmplitude: 12 + Math.random() * 22,
      driftSpeed: 0.004 + Math.random() * 0.008,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: 0.08 + Math.random() * 0.14
    };
  }

  function setupCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.max(18, Math.min(40, Math.floor((width * height) / 38000)));
    particles = Array.from({ length: targetCount }, () => createParticle(true));
  }

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y -= p.speedY;
      p.phase += p.driftSpeed;

      const currentX = p.x + Math.sin(p.phase) * p.driftAmplitude;

      let edgeFactor = 1;
      if (p.y < 100) {
        edgeFactor = Math.max(0, p.y / 100);
      } else if (p.y > height - 80) {
        edgeFactor = Math.max(0, (height - p.y) / 80);
      }

      ctx.font = `${p.size}px "Cormorant Garamond", serif`;
      ctx.fillStyle = `rgba(212, 175, 55, ${(p.baseAlpha * edgeFactor).toFixed(3)})`;
      ctx.fillText(p.symbol, currentX, p.y);

      if (p.y < -40) {
        particles[i] = createParticle(false);
      }
    }

    animationFrameId = window.requestAnimationFrame(renderFrame);
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      setupCanvas();
    }, 150);
  });

  setupCanvas();
  if (!animationFrameId) {
    animationFrameId = window.requestAnimationFrame(renderFrame);
  }
})();

// =========================================
// 初始化渲染
// =========================================

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await loadSpotifyTracksFromCSV();
  } catch (error) {
    console.error("Spotify CSV 載入失敗：", error);
    alert("Spotify 曲目資料載入失敗，請檢查 CSV。");
  }

  const initialMaestro =
    MAESTROS.find(m => m.id === selectedMaestroId) || MAESTROS[0];

  renderShowcase(initialMaestro, false);
  renderGallery();
});

