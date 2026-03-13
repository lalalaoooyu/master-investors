export interface TermDefinition {
  term: { zh: string[]; en: string[]; ja: string[] }
  definition: { zh: string; en: string; ja: string }
}

export const investmentTerms: TermDefinition[] = [
  {
    term: { zh: ['市盈率', 'PE', 'P/E'], en: ['PE ratio', 'P/E ratio', 'price-to-earnings'], ja: ['PER', '株価収益率'] },
    definition: {
      zh: '股价 ÷ 每股利润。数值越低，说明花更少的钱买到同样的利润，可能更划算。',
      en: 'Stock price ÷ earnings per share. Lower = you pay less for each dollar of profit.',
      ja: '株価÷一株利益。低いほど同じ利益を安く買えるということです。',
    },
  },
  {
    term: { zh: ['市净率', 'PB', 'P/B'], en: ['PB ratio', 'P/B ratio', 'price-to-book'], ja: ['PBR', '株価純資産倍率'] },
    definition: {
      zh: '股价 ÷ 每股净资产。低于1说明股价比公司"家底"还便宜。',
      en: 'Stock price ÷ book value per share. Below 1 means the stock costs less than the company\'s net assets.',
      ja: '株価÷一株純資産。1未満なら株が会社の資産価値より安いことを意味します。',
    },
  },
  {
    term: { zh: ['ROE', '净资产收益率'], en: ['ROE', 'return on equity'], ja: ['ROE', '自己資本利益率'] },
    definition: {
      zh: '公司用股东的钱赚了多少利润。ROE越高，说明公司越会赚钱。',
      en: 'How much profit a company makes with shareholders\' money. Higher = more efficient.',
      ja: '株主のお金でどれだけ利益を出したか。高いほど効率的な経営です。',
    },
  },
  {
    term: { zh: ['股息率', '股息收益率', '分红率'], en: ['dividend yield', 'dividend rate'], ja: ['配当利回り', '配当率'] },
    definition: {
      zh: '每年分红 ÷ 股价。像是银行存款利率，告诉你持有股票能拿到多少"利息"。',
      en: 'Annual dividends ÷ stock price. Like a savings rate — tells you how much "interest" you earn by holding.',
      ja: '年間配当÷株価。預金利率のように、持っているだけでどれだけ収入があるかを示します。',
    },
  },
  {
    term: { zh: ['护城河', '经济护城河'], en: ['moat', 'economic moat'], ja: ['堀', '経済的堀'] },
    definition: {
      zh: '巴菲特比喻：像城堡的护城河一样保护企业不被竞争对手攻破的优势，比如品牌、专利、规模效应。',
      en: 'Buffett\'s metaphor: competitive advantages that protect a business like a castle\'s moat — brands, patents, scale.',
      ja: 'バフェットの比喩：お城の堀のように企業を守る競争優位性。ブランド、特許、規模効果など。',
    },
  },
  {
    term: { zh: ['内在价值'], en: ['intrinsic value'], ja: ['本質的価値', '内在価値'] },
    definition: {
      zh: '一家公司"真正值多少钱"。如果股价低于内在价值，就像打折买好东西。',
      en: 'What a company is truly worth. If stock price is below intrinsic value, it\'s like buying on sale.',
      ja: '企業の「本当の値段」。株価がこれより低ければ、セール品を買うようなものです。',
    },
  },
  {
    term: { zh: ['安全边际'], en: ['margin of safety'], ja: ['安全余裕', '安全マージン'] },
    definition: {
      zh: '内在价值和买入价格之间的差距。差距越大越安全，就像买保险留余地。',
      en: 'The gap between intrinsic value and purchase price. Bigger gap = more protection against mistakes.',
      ja: '本質的価値と購入価格の差。大きいほど間違いに対する保護が強くなります。',
    },
  },
  {
    term: { zh: ['蓝筹股'], en: ['blue-chip', 'blue chip'], ja: ['ブルーチップ', '優良株'] },
    definition: {
      zh: '像可口可乐、强生这样大型、稳定、历史悠久的优质公司股票。',
      en: 'Stocks of large, stable, well-established companies like Coca-Cola or Johnson & Johnson.',
      ja: 'コカ・コーラやJ&Jのような大型で安定した老舗の優良企業の株。',
    },
  },
  {
    term: { zh: ['自由现金流'], en: ['free cash flow', 'FCF'], ja: ['フリーキャッシュフロー', 'FCF'] },
    definition: {
      zh: '公司赚的钱减去必要支出后，真正可以自由使用的钱。越多说明公司越"有钱"。',
      en: 'Cash left after all necessary spending. More free cash = more financial flexibility.',
      ja: '必要な支出を差し引いた後に自由に使えるお金。多いほど企業の財務力が強い。',
    },
  },
  {
    term: { zh: ['ETF', '指数基金'], en: ['ETF', 'exchange-traded fund'], ja: ['ETF', '上場投資信託'] },
    definition: {
      zh: '一篮子股票打包在一起的基金，像买"股票套餐"。一次买入就能分散投资很多公司。',
      en: 'A basket of stocks bundled together. Like a "stock combo meal" — instant diversification.',
      ja: '複数の株をまとめたファンド。「株のセットメニュー」のように一度に分散投資できます。',
    },
  },
  {
    term: { zh: ['分散投资', '多元化'], en: ['diversification', 'diversify'], ja: ['分散投資'] },
    definition: {
      zh: '不把鸡蛋放在一个篮子里。投资多种资产，降低某一个暴跌带来的损失。',
      en: 'Don\'t put all eggs in one basket. Spread investments to reduce risk from any single loss.',
      ja: '卵を一つのカゴに盛るな。複数の資産に分けて、一つの暴落リスクを減らすこと。',
    },
  },
  {
    term: { zh: ['杠杆'], en: ['leverage'], ja: ['レバレッジ'] },
    definition: {
      zh: '借钱投资，放大收益也放大风险。像是用别人的钱做生意。',
      en: 'Borrowing to invest. Amplifies both gains and losses.',
      ja: '借金して投資すること。利益もリスクも拡大します。',
    },
  },
  {
    term: { zh: ['做空'], en: ['short selling', 'shorting'], ja: ['空売り', 'ショート'] },
    definition: {
      zh: '先借股票卖掉，等跌了再买回来还。赌股票会跌的一种操作。',
      en: 'Borrow shares and sell them, hoping to buy back cheaper later. A bet that prices will fall.',
      ja: '株を借りて売り、値下がり後に買い戻す。株価下落に賭ける手法。',
    },
  },
  {
    term: { zh: ['牛市'], en: ['bull market'], ja: ['強気相場', 'ブル'] },
    definition: {
      zh: '股票市场持续上涨的时期，像公牛用角向上顶。大家普遍乐观。',
      en: 'A period of rising stock prices. Everyone is optimistic, like a bull charging upward.',
      ja: '株価が上昇し続ける時期。みんなが楽観的。雄牛が角で突き上げるイメージ。',
    },
  },
  {
    term: { zh: ['熊市'], en: ['bear market'], ja: ['弱気相場', 'ベア'] },
    definition: {
      zh: '股票市场持续下跌的时期，像熊掌向下拍。大家普遍悲观。',
      en: 'A period of falling stock prices. Pessimism dominates, like a bear swiping down.',
      ja: '株価が下落し続ける時期。悲観的なムード。熊が手で叩き下ろすイメージ。',
    },
  },
  {
    term: { zh: ['定投', '定期定额'], en: ['dollar-cost averaging', 'DCA'], ja: ['積立投資', 'ドルコスト平均法'] },
    definition: {
      zh: '每月固定投一笔钱买基金/股票。不用猜高低点，长期下来成本会被"平均"掉。',
      en: 'Investing a fixed amount regularly regardless of price. Smooths out the ups and downs over time.',
      ja: '毎月一定額を投資する方法。高値安値を気にせず、長期的にコストが平均化されます。',
    },
  },
  {
    term: { zh: ['Alpha', '阿尔法'], en: ['alpha'], ja: ['アルファ'] },
    definition: {
      zh: '超过市场平均水平的额外收益。基金经理的真本事就体现在能不能创造Alpha。',
      en: 'Returns above the market average. A fund manager\'s skill is measured by how much alpha they generate.',
      ja: '市場平均を上回る超過リターン。ファンドマネージャーの腕前を測る指標。',
    },
  },
  {
    term: { zh: ['Beta', '贝塔'], en: ['beta'], ja: ['ベータ'] },
    definition: {
      zh: '衡量股票跟大盘一起波动的程度。Beta>1波动比大盘大，<1则更稳。',
      en: 'How much a stock moves with the market. Beta > 1 = more volatile, < 1 = more stable.',
      ja: '市場と連動する度合い。Beta>1は市場より変動が大きく、<1はより安定。',
    },
  },
  {
    term: { zh: ['全天候策略', '全天候'], en: ['all-weather', 'all weather'], ja: ['オールウェザー', '全天候'] },
    definition: {
      zh: '达利欧提出的策略：不管经济好坏，都能稳定赚钱的资产配置方法。',
      en: 'Dalio\'s strategy: an asset allocation designed to perform in any economic environment.',
      ja: 'ダリオの戦略：どんな経済環境でも安定したリターンを目指す資産配分法。',
    },
  },
  {
    term: { zh: ['风险平价'], en: ['risk parity'], ja: ['リスクパリティ'] },
    definition: {
      zh: '按风险而不是按金额来分配投资。让每种资产承担差不多的风险。',
      en: 'Allocating by risk level rather than dollar amount. Each asset class bears roughly equal risk.',
      ja: 'リスクの大きさで資産配分する方法。各資産のリスク負担を均等にします。',
    },
  },
  {
    term: { zh: ['颠覆性创新', '破坏性创新'], en: ['disruptive innovation', 'disruption'], ja: ['破壊的イノベーション', 'ディスラプション'] },
    definition: {
      zh: '木头姐最爱的概念：新技术彻底改变旧行业，如电动车颠覆燃油车。',
      en: 'Cathie Wood\'s favorite: new tech that completely transforms old industries, like EVs replacing gas cars.',
      ja: 'キャシー・ウッドの核心概念：新技術が旧産業を根本的に変えること。EVが従来の車を置き換えるように。',
    },
  },
  {
    term: { zh: ['成长股'], en: ['growth stock', 'growth stocks'], ja: ['グロース株', '成長株'] },
    definition: {
      zh: '收入和利润增长很快的公司股票。可能现在贵，但赌的是未来高速增长。',
      en: 'Stocks of fast-growing companies. May be expensive now, but you\'re betting on future rapid growth.',
      ja: '収益が急成長している企業の株。今は高くても将来の高成長に賭ける投資。',
    },
  },
  {
    term: { zh: ['价值股', '价值投资'], en: ['value stock', 'value investing'], ja: ['バリュー株', 'バリュー投資'] },
    definition: {
      zh: '被市场低估、价格低于实际价值的股票。巴菲特的核心方法就是找这类股票。',
      en: 'Stocks trading below their true worth. Buffett\'s core method is finding these undervalued gems.',
      ja: '本来の価値より安く取引されている株。バフェットの核心手法はこれを見つけること。',
    },
  },
  {
    term: { zh: ['13F'], en: ['13F', '13-F'], ja: ['13F'] },
    definition: {
      zh: '美国大型基金每季度必须向SEC提交的持仓报告，公开透明，可以看到大佬们买了什么。',
      en: 'Quarterly SEC filing required from large fund managers, showing their holdings. A window into what the big players own.',
      ja: '大型ファンドがSECに四半期ごとに提出する保有報告。大物投資家の持ち株がわかります。',
    },
  },
  {
    term: { zh: ['市值'], en: ['market cap', 'market capitalization'], ja: ['時価総額'] },
    definition: {
      zh: '股价 × 总股数 = 整个公司值多少钱。苹果市值约3万亿美元。',
      en: 'Stock price × total shares = total company value. Apple\'s market cap is about $3 trillion.',
      ja: '株価×総株数＝企業全体の価値。Appleの時価総額は約3兆ドル。',
    },
  },
]
