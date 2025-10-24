const questions = [
    {
        q: "Q1. 財布を新しくするとき、あなたは？",
        options: [
            { text: "A. 見た目重視！テンション上がるデザインで選ぶ", scores: { A: 2, D: 1 } },
            { text: "B. 風水や色の意味を調べて選ぶ", scores: { D: 2, B: 1 } },
            { text: "C. ずっと同じ財布を大切に使う", scores: { C: 2 } },
            { text: "D. とりあえず使えればOK", scores: { A: 1, C: 1 } }
        ]
    },
    {
        q: "Q2. コンビニで新商品のスイーツを見つけたとき",
        options: [
            { text: "A. すぐ買っちゃう！話題には乗りたい", scores: { A: 2 } },
            { text: "B. 値段とカロリーをチェックしてから決める", scores: { B: 2 } },
            { text: "C. 必要ないしスルーする", scores: { C: 2 } },
            { text: "D. ご褒美の日に買う", scores: { D: 1, B: 1 } }
        ]
    },
    {
        q: "Q3. 「臨時収入が入った！」さて何に使う？",
        options: [
            { text: "A. 欲しかったものに即投資", scores: { A: 2 } },
            { text: "B. まず貯金", scores: { B: 2, C: 1 } },
            { text: "C. 半分は貯金、半分は楽しみへ", scores: { B: 1, A: 1 } },
            { text: "D. 誰かにごちそうしたくなる", scores: { D: 2 } }
        ]
    },
    {
        q: "Q4. 金運アップ神社に誘われたら？",
        options: [
            { text: "A. 面白そうだから行く！", scores: { A: 2 } },
            { text: "B. ご利益あるなら行くけど、信じすぎはしない", scores: { B: 2 } },
            { text: "C. あまり興味がない", scores: { C: 2 } },
            { text: "D. お守りを買ってちゃんとお参りする", scores: { D: 2 } }
        ]
    },
    {
        q: "Q5. 仕事で失敗したときの第一反応は？",
        options: [
            { text: "A. 次のチャンスで取り返す！", scores: { A: 2 } },
            { text: "B. 分析して改善策を考える", scores: { B: 2 } },
            { text: "C. 落ち込んでしばらく動けない", scores: { C: 2 } },
            { text: "D. 誰かに話して気持ちを整える", scores: { D: 2 } }
        ]
    },
    {
        q: "Q6. 「お金＝？」という言葉の続きを選ぶなら？",
        options: [
            { text: "A. 自由", scores: { A: 2 } },
            { text: "B. 努力の証", scores: { B: 2 } },
            { text: "C. 不安の原因", scores: { C: 2 } },
            { text: "D. 愛と繋がり", scores: { D: 2 } }
        ]
    },
    {
        q: "Q7. クレジットカードの請求書を見るときの気持ちは？",
        options: [
            { text: "A. 見る前にドキドキする", scores: { A: 1, C: 1 } },
            { text: "B. 計算通りにいったかチェック", scores: { B: 2 } },
            { text: "C. 毎回「うわっ」と思う", scores: { C: 2 } },
            { text: "D. ほぼ自動引き落としで気にしない", scores: { D: 1, A: 1 } }
        ]
    },
    {
        q: "Q8. 友人に「副業やらない？」と言われたら？",
        options: [
            { text: "A. 話を聞いてチャンスがあれば挑戦", scores: { A: 2 } },
            { text: "B. リスクを考えて慎重に判断", scores: { B: 2 } },
            { text: "C. 安定が一番。断る", scores: { C: 2 } },
            { text: "D. 「楽しそう！」と思えば即参加", scores: { A: 1, D: 1 } }
        ]
    },
    {
        q: "Q9. 朝の出勤中、ふと空を見上げることは？",
        options: [
            { text: "A. よくある。気分の流れを感じる", scores: { D: 2 } },
            { text: "B. ほとんどない", scores: { B: 1, C: 1 } },
            { text: "C. 疲れてるときだけ", scores: { C: 2 } },
            { text: "D. 空を見ると直感が冴える気がする", scores: { D: 2, A: 1 } }
        ]
    },
    {
        q: "Q10. 「運」はどうやって引き寄せられると思う？",
        options: [
            { text: "A. 行動力とタイミング", scores: { A: 2 } },
            { text: "B. 計画と努力", scores: { B: 2 } },
            { text: "C. 運は決まっている", scores: { C: 2 } },
            { text: "D. 感謝と波動", scores: { D: 2 } }
        ]
    },
    {
        q: "Q11. ATMの列で前の人がすごく遅い。あなたは？",
        options: [
            { text: "A. イライラしてスマホを見る", scores: { A: 1, C: 1 } },
            { text: "B. 別のATMを探す", scores: { B: 2 } },
            { text: "C. 待つしかないと諦める", scores: { C: 2 } },
            { text: "D. 「お金の神様が時間をくれてる」と思う", scores: { D: 2 } }
        ]
    },
    {
        q: "Q12. 「宝くじ1億円が当たったら」最初にすることは？",
        options: [
            { text: "A. 家や車など形に残る買い物", scores: { A: 2 } },
            { text: "B. 運用や投資を勉強する", scores: { B: 2 } },
            { text: "C. 家族に分ける", scores: { D: 1, C: 1 } },
            { text: "D. 自分磨きに使う", scores: { D: 2 } }
        ]
    }
];

const archetypes = {
    "A": {
        name: "フローハンター",
        subtitle: "行動力と直感で金脈を掴む冒険者",
        level: "金運波動レベル：★★★★☆（流動型）",
        levelDesc: "金脈が活発に動き始めています",
        source: "あなたの金運の源泉は「行動力」と「タイミングを掴む直感」です。じっとしているよりも、動いている時にチャンスが舞い込む体質。流れに乗る力が強く、新しい機会を嗅ぎ分ける嗅覚に優れています。",
        flow: "突然の臨時収入、思いがけないビジネスチャンス、人からの紹介など、予測不可能な形でお金が流れ込んできます。副業や新規事業、投資など「動的な収入源」との相性が抜群。停滞よりも変化の中で金運が開花します。",
        block: "「計画なき行動」と「飽き」です。勢いだけで突っ走ると、思わぬ出費や失敗に繋がります。また、同じことを続けるのが苦手で、安定収入を手放してしまうことも。焦りからくる無駄遣いにも注意が必要です。",
        actions: [
            "朝日を浴びながら「今日のチャンスを掴む」と声に出す",
            "財布に新しいお札を1枚入れて、流れを新鮮に保つ",
            "週に1回、行ったことのない場所や店を訪れる",
            "直感でピンときたアイデアは48時間以内に行動に移す",
            "「流れに乗る」ために、小さなリスクを恐れない練習をする"
        ]
    },
    "B": {
        name: "アナリティックマスター",
        subtitle: "計画と戦略で財を築く設計士",
        level: "金運波動レベル：★★★★★（安定型）",
        levelDesc: "計算された金運が着実に構築されています",
        source: "あなたの金運の源泉は「計画性」と「データ分析力」です。感情ではなく論理で動き、リスクを計算して最適解を導き出す力があります。コツコツ積み上げる堅実さが、長期的な財産形成に繋がります。",
        flow: "給与、定期収入、計画的な投資リターンなど、予測可能で安定した形でお金が流れます。資産運用、不動産、長期投資など「データに基づく収入源」で力を発揮。時間をかけて確実に増やしていくタイプです。",
        block: "「過度な慎重さ」と「チャンスの見逃し」です。リスクを恐れすぎて、本来掴めたはずのチャンスを逃すことがあります。また、計画通りにいかないとストレスを感じ、柔軟性を失いがち。完璧主義が足かせになることも。",
        actions: [
            "毎朝、家計簿や資産状況を確認して「増えている実感」を味わう",
            "月に1度、金運アップのための新しい知識を学ぶ時間を作る",
            "財布の中身を定期的に整理し、レシートは即座に処理する",
            "「計画外の小さな贅沢」を月1回許可して、心の余裕を作る",
            "感謝の気持ちを数値化して記録する（例：今月の幸運ポイント+10）"
        ]
    },
    "C": {
        name: "ストイックソウル",
        subtitle: "我慢と節制で財を守る賢者",
        level: "金運波動レベル：★★★☆☆（蓄積型）",
        levelDesc: "守りの金運が着実に蓄えられています",
        source: "あなたの金運の源泉は「我慢強さ」と「節制の精神」です。無駄を削ぎ落とし、本当に必要なものだけを見極める力があります。派手さはありませんが、確実に財を蓄えていく堅実な体質を持っています。",
        flow: "コツコツとした貯蓄、節約による余剰資金、固定給など、堅実で確実な形でお金が貯まります。大きな収入よりも「出ていくお金を減らす」ことで資産を増やすタイプ。守りの金運に優れています。",
        block: "「過度な節約による幸福度の低下」と「チャンスへの投資不足」です。お金を使うこと自体に罪悪感を感じ、人生を楽しめなくなる危険性があります。また、自己投資や新しい挑戦に必要な支出を避けすぎると、成長が止まってしまいます。",
        actions: [
            "毎日寝る前に「今日守れた豊かさ」に感謝する言葉を唱える",
            "月に1度、自分へのご褒美として「罪悪感なく使えるお金」を設定する",
            "貯金額を視覚化（グラフや表）して、達成感を味わう",
            "「増やす」ではなく「守る」意識で財布を神聖な場所として扱う",
            "週1回、無料で楽しめる豊かさ（自然、人との会話）を味わう時間を作る"
        ]
    },
    "D": {
        name: "スピリチュアルリッチ",
        subtitle: "感謝と愛で富を引き寄せる魔法使い",
        level: "金運波動レベル：★★★★☆（波動型）",
        levelDesc: "感情の波が金運と連動し始めています",
        source: "あなたの金運の源泉は「感謝の心」と「愛の波動」です。お金を単なる数字ではなく、エネルギーとして捉えており、良い波動を出すことで自然と豊かさが集まってきます。人との繋がりが金運を運んでくる体質です。",
        flow: "贈り物、人からの紹介による仕事、予期せぬ援助など、人を介した形でお金が流れ込みます。また、感謝や喜びを感じている時に臨時収入が入るなど、感情と金運が連動しやすいのが特徴です。",
        block: "「感情の浮き沈みによる金運の不安定さ」と「現実的な管理不足」です。ネガティブな感情に支配されると、同時に金運も滞ります。また、波動やスピリチュアルに偏りすぎて、実務的なお金の管理が疎かになる危険性もあります。",
        actions: [
            "毎朝、鏡に向かって「私は豊かさに値する」と笑顔で宣言する",
            "お金を支払う時は「ありがとう」と心の中で唱える",
            "月光浴をしながら財布を浄化し、感謝のエネルギーを送る",
            "人に小さな親切をする日を週1回設け、循環を作る",
            "ネガティブな感情が湧いた時は、深呼吸して「豊かさは既にある」と唱える"
        ]
    },
    "AB": {
        name: "ダイヤモンドトレーダー",
        subtitle: "直感と分析を融合させた黄金バランサー",
        level: "金運波動レベル：★★★★★（最高位・均衡型）",
        levelDesc: "直感と理性が完璧に融合した最強の金運状態",
        source: "あなたの金運の源泉は「直感」と「分析力」の完璧な融合です。チャンスを嗅ぎ分ける感覚と、それを論理的に精査する力の両方を持っています。右脳と左脳がバランスよく働き、最適な判断を下せる稀有な体質です。",
        flow: "多様な収入源から、予測可能なものと突発的なもの、両方の形でお金が流れ込みます。本業の安定収入に加え、投資や副業での臨時収入もあり、収入の柱が複数ある理想的な状態を作りやすいタイプです。",
        block: "「完璧主義による決断の遅れ」と「選択肢の多さからくる迷い」です。両方の視点を持つがゆえに、かえって決断に時間がかかることがあります。また、器用貧乏になり、一つのことを極められない危険性も秘めています。",
        actions: [
            "朝、直感で選んだラッキーカラーの小物を身につける",
            "週次で収支を分析しつつ、月次では「直感で感じる金運」も記録する",
            "重要な決断の際は、データ分析と直感の両方を使い、一致した時だけ実行する",
            "財布には「計画的な予算メモ」と「幸運のお守り」を両方入れる",
            "論理的な投資と、直感で選ぶ小さな賭けを両立させる"
        ]
    },
    "AD": {
        name: "ゴールドクリエイター",
        subtitle: "インスピレーションから富を生み出す創造者",
        level: "金運波動レベル：★★★★☆（創造型）",
        levelDesc: "創造性とエネルギーが金運を生み出しています",
        source: "あなたの金運の源泉は「インスピレーション」と「創造性」です。ゼロから何かを生み出すエネルギーに満ちており、既存の枠にとらわれない発想で富を引き寄せます。情熱と直感が火花を散らす時、金運は最高潮に達します。",
        flow: "クリエイティブな仕事、アイデアの商品化、SNSやコンテンツ収益など、あなた独自の創造物から収入が生まれます。人と違うことをする勇気が、唯一無二の収入源を生み出す鍵です。",
        block: "「アイデアの分散」と「継続性の欠如」です。次から次へと新しいアイデアが湧くため、一つのことを完成させる前に別のことに手を出してしまいがち。また、スピリチュアルに傾きすぎて現実的な実行が伴わないことも。",
        actions: [
            "毎朝、インスピレーションが降りてきた瞬間をメモする習慣をつける",
            "満月の夜に「私の創造性は富を生む」と宣言する",
            "週に1度、完全に新しいことに挑戦して創造エネルギーを活性化させる",
            "アイデアを現実化するための「24時間ルール」を設定する",
            "感謝と行動、両方のエネルギーを同時に高める瞑想を日課にする"
        ]
    },
    "BC": {
        name: "シールドアーキテクト",
        subtitle: "計画と忍耐で財の要塞を築く建築家",
        level: "金運波動レベル：★★★★☆（要塞型）",
        levelDesc: "堅固な防御が長期的な富を守り育てています",
        source: "あなたの金運の源泉は「計画性」と「忍耐力」の融合です。長期的な視点で財を守り育てる力があり、一時的な誘惑に惑わされません。時間をかけて確実に、揺るぎない財の基盤を作り上げるタイプです。",
        flow: "定期収入、長期投資の配当、不動産収入など、時間をかけて育てた「財の木」から果実が実ります。一攫千金よりも、10年後、20年後の安定を見据えた収入構造を自然と作り上げます。",
        block: "「過度なリスク回避による成長機会の損失」と「変化への抵抗」です。守りが強すぎて攻めに転じられず、人生が単調になりがち。また、計画が崩れることへの恐怖から、柔軟性を失い、新しいチャンスを逃すこともあります。",
        actions: [
            "毎月1日に、長期財務計画を見直し「育っている実感」を味わう",
            "貯金の一部を「成長のための冒険資金」として別口座に分ける",
            "年に1度、小さくても良いので「計画外の贅沢」を自分に許す",
            "財布を神聖な金庫として扱い、週1回感謝の気持ちで磨く",
            "「守る」だけでなく「育てる」意識を持つために、植物を育てる"
        ]
    },
    "CD": {
        name: "ルナバランサー",
        subtitle: "内面の安定が金運を導く月の守護者",
        level: "金運波動レベル：★★★☆☆（調和型）",
        levelDesc: "内なる平和が外の豊かさを引き寄せ始めています",
        source: "あなたの金運の源泉は「内面の安定」と「感情の調和」です。心が穏やかな時、自然と必要なお金が手に入る不思議な体質。派手さはありませんが、真に必要なものは必ず与えられるという宇宙の法則を体現しています。",
        flow: "必要な時に必要なだけ入ってくる、という「ちょうどいい豊かさ」が特徴です。人からの援助、予期せぬ収入、節約による余裕など、多様な形で「足りている」状態が維持されます。",
        block: "「過度な遠慮と受け取り拒否」、そして「自己価値の低さ」です。豊かさを受け取ることに罪悪感を感じ、せっかくのチャンスを自ら手放してしまうことがあります。また、感情の波に飲まれると、金運も一緒に沈んでしまいます。",
        actions: [
            "毎晩、今日得た豊かさ（お金以外も含む）を3つ書き出す",
            "新月と満月の夜、財布を月光浴させ「受け取る準備」をする",
            "「私は豊かさを受け取るに値する」と毎朝鏡の前で宣言する",
            "心が穏やかな状態を保つために、週1回自然に触れる時間を作る",
            "人からの好意やプレゼントを、感謝して素直に受け取る練習をする"
        ]
    }
};

let currentQuestion = 0;
let scores = { A: 0, B: 0, C: 0, D: 0 };

function startTest() {
    document.getElementById('welcomeScreen').style.display = 'none';
    document.getElementById('questionScreen').style.display = 'block';
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('questionNumber').textContent = `質問 ${currentQuestion + 1} / ${questions.length}`;
    document.getElementById('questionText').textContent = question.q;
    
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.textContent = option.text;
        button.onclick = () => selectOption(option.scores);
        optionsDiv.appendChild(button);
    });
}

function selectOption(optionScores) {
    for (let key in optionScores) {
        scores[key] += optionScores[key];
    }
    
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const topTwo = sortedScores.slice(0, 2);
    
    let resultType;
    if (topTwo[0][1] >= topTwo[1][1] + 4) {
        resultType = topTwo[0][0];
    } else {
        resultType = [topTwo[0][0], topTwo[1][0]].sort().join('');
    }
    
    const result = archetypes[resultType];
    
    document.getElementById('questionScreen').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'block';
    
    document.getElementById('resultType').textContent = result.name;
    document.getElementById('resultSubtitle').textContent = result.subtitle;
    document.getElementById('waveLevel').textContent = result.level;
    document.getElementById('waveLevelDesc').textContent = result.levelDesc;
    document.getElementById('fortuneSource').textContent = result.source;
    document.getElementById('moneyFlow').textContent = result.flow;
    document.getElementById('moneyBlock').textContent = result.block;
    
    const actionList = document.getElementById('actionList');
    actionList.innerHTML = '';
    result.actions.forEach(action => {
        const li = document.createElement('li');
        li.textContent = action;
        actionList.appendChild(li);
    });
    
    window.scrollTo(0, 0);
}

function restartTest() {
    currentQuestion = 0;
    scores = { A: 0, B: 0, C: 0, D: 0 };
    document.getElementById('resultScreen').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'block';
    window.scrollTo(0, 0);
}
