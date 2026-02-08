const mbtiData = {
    INTJ: {
        icon: "🏗️",
        name: "建築家",
        group: "analyst",
        description: "戦略的で独創的な思考を持つINTJ。効率を重視し、完璧を追求するあなたには、計算された味のバランスと洗練された食体験がぴったりです。",
        foods: [
            { emoji: "🍣", name: "高級寿司", desc: "精密な技術と素材の追求" },
            { emoji: "☕", name: "スペシャルティコーヒー", desc: "深い知識と探究心で楽しむ" },
            { emoji: "🍫", name: "ダークチョコレート", desc: "複雑で奥深い味わい" },
            { emoji: "🥩", name: "熟成ステーキ", desc: "時間をかけた完璧な仕上がり" },
            { emoji: "🍷", name: "赤ワイン", desc: "知的な味覚体験" },
            { emoji: "🧀", name: "熟成チーズ", desc: "深みのある複雑な風味" }
        ],
        reason: "INTJは質を重視するため、手間暇かけて作られた本格的な料理を好みます。見た目の華やかさよりも、味の深さと技術の高さに価値を見出します。"
    },
    INTP: {
        icon: "🧠",
        name: "論理学者",
        group: "analyst",
        description: "好奇心旺盛で分析的なINTP。新しいアイデアや理論を探求するように、食でも未知の味わいを探求することを楽しみます。",
        foods: [
            { emoji: "🍜", name: "世界各国の麺料理", desc: "多様な文化を味で探求" },
            { emoji: "🌮", name: "フュージョン料理", desc: "異なる文化の融合" },
            { emoji: "🍵", name: "各種ハーブティー", desc: "知的好奇心を満たす多様性" },
            { emoji: "🥘", name: "エスニック料理", desc: "スパイスの科学を楽しむ" },
            { emoji: "🧪", name: "分子ガストロノミー", desc: "科学と料理の融合" },
            { emoji: "🍙", name: "変わり種おにぎり", desc: "シンプルなのに奥深い" }
        ],
        reason: "INTPは知的好奇心が強く、新しい味の組み合わせや珍しい食材に魅了されます。食べることも一つの実験として楽しむタイプです。"
    },
    ENTJ: {
        icon: "👑",
        name: "指揮官",
        group: "analyst",
        description: "リーダーシップと決断力のENTJ。大胆でパワフルな食事を好み、食事の場もビジネスの延長として活用します。",
        foods: [
            { emoji: "🥩", name: "Tボーンステーキ", desc: "豪快でパワフルな一品" },
            { emoji: "🦞", name: "ロブスター", desc: "贅沢で存在感のある食材" },
            { emoji: "🍖", name: "BBQリブ", desc: "大胆で力強い味わい" },
            { emoji: "🥂", name: "シャンパン", desc: "成功を祝う乾杯の一杯" },
            { emoji: "🍝", name: "トリュフパスタ", desc: "高級感と満足感の両立" },
            { emoji: "🫕", name: "しゃぶしゃぶ", desc: "みんなで囲む指揮官の食卓" }
        ],
        reason: "ENTJは食事にも効率とインパクトを求めます。ビジネスディナーにふさわしい高級感のある料理や、エネルギーチャージできるパワフルな食事を好みます。"
    },
    ENTP: {
        icon: "💡",
        name: "討論者",
        group: "analyst",
        description: "創造的で議論好きなENTP。従来の枠にとらわれない発想で、食の世界でも新しい組み合わせや体験を追求します。",
        foods: [
            { emoji: "🌶️", name: "激辛料理チャレンジ", desc: "刺激と挑戦を求めて" },
            { emoji: "🍕", name: "創作ピザ", desc: "自由な発想のトッピング" },
            { emoji: "🥙", name: "ストリートフード", desc: "世界中の屋台料理を制覇" },
            { emoji: "🍦", name: "変わり種アイス", desc: "わさび味？チーズ味？" },
            { emoji: "🫔", name: "タコス", desc: "カスタマイズの自由度" },
            { emoji: "🍿", name: "グルメポップコーン", desc: "意外な味の組み合わせ" }
        ],
        reason: "ENTPは型破りな体験を好みます。「これとこれを組み合わせたらどうなる？」という好奇心が、食の冒険を駆り立てます。"
    },
    INFJ: {
        icon: "🔮",
        name: "提唱者",
        group: "diplomat",
        description: "深い洞察力と理想主義のINFJ。食事にも意味を求め、心と体を癒す食べ物に惹かれます。",
        foods: [
            { emoji: "🍵", name: "抹茶スイーツ", desc: "静寂の中の深い味わい" },
            { emoji: "🥗", name: "オーガニックサラダ", desc: "体と地球への思いやり" },
            { emoji: "🍲", name: "薬膳スープ", desc: "心身を整える温かさ" },
            { emoji: "🫖", name: "ハーブティー", desc: "内省のひとときのお供" },
            { emoji: "🍰", name: "手作りケーキ", desc: "心を込めた特別な一品" },
            { emoji: "🍙", name: "精進料理", desc: "哲学のある食事" }
        ],
        reason: "INFJは食事に深い意味を見出します。食べ物を通じて自分や周囲の健康を考え、心が温まるような食体験を大切にします。"
    },
    INFP: {
        icon: "🦄",
        name: "仲介者",
        group: "diplomat",
        description: "夢見がちで共感力の高いINFP。美しく、物語のある食事に心を動かされます。",
        foods: [
            { emoji: "🧁", name: "デコレーションカップケーキ", desc: "可愛さに心躍る" },
            { emoji: "🥞", name: "ふわふわパンケーキ", desc: "幸せが溢れる朝食" },
            { emoji: "🍓", name: "フルーツパフェ", desc: "色彩豊かな芸術作品" },
            { emoji: "🫕", name: "チーズフォンデュ", desc: "温かい思い出を作る" },
            { emoji: "🍡", name: "和菓子", desc: "季節を感じる繊細な美" },
            { emoji: "🌸", name: "桜餅", desc: "日本の四季を味わう" }
        ],
        reason: "INFPは見た目の美しさや食事にまつわるストーリーに感動します。インスタ映えする料理に自然と惹かれ、食事を芸術として楽しみます。"
    },
    ENFJ: {
        icon: "🌟",
        name: "主人公",
        group: "diplomat",
        description: "カリスマ的で思いやりのあるENFJ。みんなで楽しめる食事や、人を喜ばせる料理が大好きです。",
        foods: [
            { emoji: "🍕", name: "手作りピザパーティー", desc: "みんなで作る楽しさ" },
            { emoji: "🫕", name: "鍋料理", desc: "心も体も温まる団らん" },
            { emoji: "🎂", name: "バースデーケーキ", desc: "大切な人を祝う特別感" },
            { emoji: "🥘", name: "パエリア", desc: "華やかでシェアしやすい" },
            { emoji: "🍱", name: "手作り弁当", desc: "愛情がたっぷり詰まった" },
            { emoji: "🧆", name: "タパス各種", desc: "会話が弾む小皿料理" }
        ],
        reason: "ENFJは食事を通じて人とのつながりを深めます。みんなでシェアできる料理や、手料理でもてなすことに喜びを感じます。"
    },
    ENFP: {
        icon: "🎭",
        name: "運動家",
        group: "diplomat",
        description: "情熱的で自由なENFP。人生を楽しむように食事も楽しみ、ワクワクする食体験を常に求めています。",
        foods: [
            { emoji: "🌈", name: "レインボーケーキ", desc: "見るだけでテンションUP" },
            { emoji: "🥡", name: "食べ歩きグルメ", desc: "街を探検しながら" },
            { emoji: "🍹", name: "トロピカルスムージー", desc: "ビタミンカラーで元気に" },
            { emoji: "🥟", name: "餃子パーティー", desc: "作るのも食べるのも楽しい" },
            { emoji: "🍩", name: "カラフルドーナツ", desc: "選ぶ楽しさが止まらない" },
            { emoji: "🧇", name: "トッピングワッフル", desc: "自由にカスタマイズ" }
        ],
        reason: "ENFPは食事を一つの冒険として捉えます。カラフルで楽しい見た目、新しい味の発見、そして誰かと分かち合う喜びを求めます。"
    },
    ISTJ: {
        icon: "📋",
        name: "管理者",
        group: "sentinel",
        description: "責任感が強く信頼されるISTJ。定番の美味しさを大切にし、品質が保証された料理を好みます。",
        foods: [
            { emoji: "🍚", name: "定食", desc: "バランスの取れた正統派" },
            { emoji: "🍛", name: "家庭のカレーライス", desc: "安定の美味しさ" },
            { emoji: "🥪", name: "定番サンドイッチ", desc: "確実で裏切らない味" },
            { emoji: "🍖", name: "とんかつ定食", desc: "ガツンと満足の王道" },
            { emoji: "🍺", name: "生ビール", desc: "仕事終わりの一杯" },
            { emoji: "🍙", name: "塩おにぎり", desc: "シンプルイズベスト" }
        ],
        reason: "ISTJは信頼性と一貫性を重視します。「いつもの美味しさ」に安心感を覚え、伝統的な定番メニューを好みます。"
    },
    ISFJ: {
        icon: "🤝",
        name: "擁護者",
        group: "sentinel",
        description: "温かくて献身的なISFJ。手間暇かけた家庭的な料理や、思い出の味に心を寄せます。",
        foods: [
            { emoji: "🍲", name: "肉じゃが", desc: "おふくろの味の代表" },
            { emoji: "🍙", name: "手作りおにぎり", desc: "愛情の詰まった一品" },
            { emoji: "🥧", name: "アップルパイ", desc: "家庭の温もりの象徴" },
            { emoji: "🍜", name: "煮込みうどん", desc: "寒い日に体を温める" },
            { emoji: "🧁", name: "手作りクッキー", desc: "大切な人への贈り物" },
            { emoji: "🫖", name: "温かい緑茶", desc: "ほっとする日常の一杯" }
        ],
        reason: "ISFJは家庭の味や手作りの温もりを大切にします。誰かのために作る料理、そして懐かしい味に安らぎを感じます。"
    },
    ESTJ: {
        icon: "⚖️",
        name: "幹部",
        group: "sentinel",
        description: "組織的で決断力のあるESTJ。効率よく質の高い食事を好み、コスパの良さも重要なポイントです。",
        foods: [
            { emoji: "🥩", name: "ビーフステーキ", desc: "王道の食事" },
            { emoji: "🍛", name: "ビジネスランチ", desc: "効率的で質の高い" },
            { emoji: "🍣", name: "回転寿司", desc: "効率と品質のバランス" },
            { emoji: "🥗", name: "パワーサラダ", desc: "栄養バランス重視" },
            { emoji: "🍖", name: "焼肉", desc: "チームビルディングの場" },
            { emoji: "🍺", name: "ビールと枝豆", desc: "定番の組み合わせ" }
        ],
        reason: "ESTJは効率性と品質のバランスを重視します。無駄のない食事選びで、確実に満足できるメニューを選びます。"
    },
    ESFJ: {
        icon: "💝",
        name: "領事",
        group: "sentinel",
        description: "社交的で思いやり深いESFJ。みんなが笑顔になれる食卓を作ることに喜びを感じます。",
        foods: [
            { emoji: "🎂", name: "手作りケーキ", desc: "お祝いの食卓に欠かせない" },
            { emoji: "🫕", name: "おでん", desc: "みんなで囲む冬の定番" },
            { emoji: "🍱", name: "お弁当", desc: "家族への愛情表現" },
            { emoji: "🥘", name: "シチュー", desc: "寒い日のおもてなし" },
            { emoji: "🍪", name: "手作りお菓子", desc: "ご近所へのおすそ分け" },
            { emoji: "🍕", name: "宅配ピザ", desc: "みんなで楽しむ休日" }
        ],
        reason: "ESFJは食事を通じたおもてなしが得意です。家族や友人が喜ぶ顔を見るために、心を込めた料理を作ります。"
    },
    ISTP: {
        icon: "🔧",
        name: "巨匠",
        group: "explorer",
        description: "実践的で器用なISTP。シンプルで機能的な食事を好み、自分の手で作ることも楽しみます。",
        foods: [
            { emoji: "🍖", name: "燻製料理", desc: "自分で仕込む楽しさ" },
            { emoji: "🔥", name: "炭火焼き", desc: "火加減を極める" },
            { emoji: "🍜", name: "ラーメン", desc: "シンプルだけど奥深い" },
            { emoji: "🥩", name: "ジビエ料理", desc: "野性的で本格的" },
            { emoji: "🍺", name: "クラフトビール", desc: "職人の技を味わう" },
            { emoji: "🐟", name: "自分で釣った魚", desc: "体験から食卓へ" }
        ],
        reason: "ISTPは「自分で作る」「自分で獲る」というプロセスを楽しみます。料理の技術を磨くことにも興味を持ちます。"
    },
    ISFP: {
        icon: "🎨",
        name: "冒険家",
        group: "explorer",
        description: "芸術的で感性豊かなISFP。五感で楽しめる食体験、特に美しい盛り付けやデリケートな味わいに心を動かされます。",
        foods: [
            { emoji: "🍰", name: "フレンチパティスリー", desc: "芸術品のような美しさ" },
            { emoji: "🌸", name: "花をあしらった料理", desc: "食べるのがもったいない" },
            { emoji: "🍧", name: "かき氷（シロップ手作り）", desc: "季節を感じる涼" },
            { emoji: "🫖", name: "アフタヌーンティー", desc: "優雅なひととき" },
            { emoji: "🎨", name: "デコレーション寿司", desc: "見た目も味も芸術" },
            { emoji: "🍨", name: "ジェラート", desc: "色彩と味の調和" }
        ],
        reason: "ISFPは食事を芸術として捉えます。見た目の美しさ、香り、食感など五感すべてで食を楽しむことを大切にします。"
    },
    ESTP: {
        icon: "🏄",
        name: "起業家",
        group: "explorer",
        description: "エネルギッシュで行動派のESTP。刺激的な味やアクティブな食体験を求め、今この瞬間を楽しみます。",
        foods: [
            { emoji: "🌶️", name: "激辛料理", desc: "刺激を求めるスリル" },
            { emoji: "🍔", name: "グルメバーガー", desc: "豪快にかぶりつく" },
            { emoji: "🦀", name: "カニの丸かじり", desc: "ワイルドに楽しむ" },
            { emoji: "🍗", name: "フライドチキン", desc: "手づかみで豪快に" },
            { emoji: "🍻", name: "クラフトビール飲み比べ", desc: "常に新しい発見を" },
            { emoji: "🥊", name: "大食いチャレンジ", desc: "限界に挑戦" }
        ],
        reason: "ESTPは食事にもスリルと刺激を求めます。大胆な味付けや、ワイルドな食べ方で、食事そのものをアクティビティとして楽しみます。"
    },
    ESFP: {
        icon: "🎉",
        name: "エンターテイナー",
        group: "explorer",
        description: "陽気で楽しいことが大好きなESFP。食事は最高のエンターテイメント！みんなで盛り上がれる食体験を愛します。",
        foods: [
            { emoji: "🍕", name: "ピザパーティー", desc: "盛り上がりNo.1" },
            { emoji: "🎪", name: "食べ放題ビュッフェ", desc: "全部試したい！" },
            { emoji: "🍹", name: "カクテル各種", desc: "パーティーの主役" },
            { emoji: "🧀", name: "チーズタッカルビ", desc: "SNS映え抜群" },
            { emoji: "🍢", name: "屋台グルメ", desc: "お祭り気分で" },
            { emoji: "🎂", name: "サプライズケーキ", desc: "パーティーの盛り上げ役" }
        ],
        reason: "ESFPは食事を最高のパーティーにします。みんなで分け合い、写真を撮り、笑い合う。食べること＝楽しむことです。"
    }
};
