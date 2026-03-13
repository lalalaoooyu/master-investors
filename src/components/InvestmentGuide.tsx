import { useLanguage } from '../i18n/LanguageContext'
import type { Lang } from '../i18n/translations'

interface GuideItem {
  ticker: string
  name: { zh: string; en: string; ja: string }
  desc: { zh: string; en: string; ja: string }
  why: { zh: string; en: string; ja: string }
  tip?: { zh: string; en: string; ja: string }
}

interface GuideLevel {
  items: GuideItem[]
}

const levels: Record<string, GuideLevel> = {
  beginner: {
    items: [
      {
        ticker: 'VOO',
        name: {
          zh: 'Vanguard S&P 500 ETF',
          en: 'Vanguard S&P 500 ETF',
          ja: 'Vanguard S&P 500 ETF',
        },
        desc: {
          zh: '追踪美国500家最大公司的指数基金，一键买入"美国经济"。',
          en: 'Tracks the 500 largest US companies. One purchase = the entire US economy.',
          ja: '米国最大手500社を追跡するインデックスファンド。一つ買うだけで米国経済全体に投資。',
        },
        why: {
          zh: '巴菲特多次公开推荐：普通投资者买VOO就够了。年均回报约10%，费率仅0.03%。',
          en: 'Buffett recommends this publicly: for most investors, VOO is enough. ~10% avg annual return, 0.03% fee.',
          ja: 'バフェットが公に推奨：一般投資家はVOOで十分。平均年間リターン約10%、手数料わずか0.03%。',
        },
        tip: {
          zh: '适合每月定投，不用管涨跌。持有10年以上收益概率最高。',
          en: 'Great for monthly DCA. Don\'t worry about ups and downs. Best results over 10+ years.',
          ja: '毎月の積立投資に最適。上がり下がりを気にせず、10年以上の長期保有が効果的。',
        },
      },
      {
        ticker: 'QQQ',
        name: {
          zh: 'Invesco 纳斯达克100 ETF',
          en: 'Invesco Nasdaq-100 ETF',
          ja: 'Invesco ナスダック100 ETF',
        },
        desc: {
          zh: '追踪纳斯达克100指数，包含苹果、微软、英伟达等科技巨头。',
          en: 'Tracks the Nasdaq-100: Apple, Microsoft, NVIDIA, and other tech giants.',
          ja: 'ナスダック100を追跡：Apple、Microsoft、NVIDIAなどテック大手。',
        },
        why: {
          zh: '科技是未来，QQQ让你一键投资全球最强科技公司。近10年年化约18%，但波动比VOO大。',
          en: 'Tech is the future. QQQ gives exposure to the world\'s strongest tech companies. ~18% avg return over 10 years, but more volatile than VOO.',
          ja: 'テックは未来。世界最強のテック企業に一括投資。過去10年平均約18%のリターン、ただしVOOより変動が大きい。',
        },
        tip: {
          zh: '可以VOO + QQQ搭配，比如7:3比例，稳中求进。',
          en: 'Combine VOO + QQQ, e.g. 70/30 split, for balanced growth.',
          ja: 'VOO + QQQを7:3で組み合わせると、安定と成長のバランスが取れます。',
        },
      },
      {
        ticker: 'VTI',
        name: {
          zh: 'Vanguard 全美股票 ETF',
          en: 'Vanguard Total Stock Market ETF',
          ja: 'Vanguard 米国株式トータル ETF',
        },
        desc: {
          zh: '覆盖美国整个股票市场（大中小盘约4000只股票），比VOO更"全面"。',
          en: 'Covers the entire US stock market (~4000 stocks including small-caps). Broader than VOO.',
          ja: '米国全株式市場をカバー（大中小型約4000銘柄）。VOOより幅広い。',
        },
        why: {
          zh: '最省心的"一劳永逸"选择。一只基金搞定所有美股，适合完全不想研究的人。',
          en: 'The ultimate "set and forget" choice. One fund covers all US stocks.',
          ja: '究極の「放置投資」。一つのファンドで全米株式をカバー。',
        },
      },
    ],
  },
  intermediate: {
    items: [
      {
        ticker: 'SCHD',
        name: {
          zh: 'Schwab 美国股息 ETF',
          en: 'Schwab US Dividend Equity ETF',
          ja: 'Schwab 米国配当 ETF',
        },
        desc: {
          zh: '精选高质量股息股，每季度发分红。像是给自己发"工资"的基金。',
          en: 'High-quality dividend stocks that pay quarterly. Like getting a regular "paycheck" from your investments.',
          ja: '高品質な配当株を厳選。四半期ごとに配当金が入る「お給料」のようなファンド。',
        },
        why: {
          zh: '韦斯的理念：好公司会持续分红。SCHD帮你选好股息股，股息率约3.5%，适合长期稳定收益。',
          en: 'Weiss\'s philosophy: great companies share profits. SCHD picks quality dividend stocks, ~3.5% yield.',
          ja: 'ワイスの哲学：良い企業は配当を出し続ける。配当利回り約3.5%で安定収益。',
        },
      },
      {
        ticker: 'ARKK',
        name: {
          zh: 'ARK Innovation ETF',
          en: 'ARK Innovation ETF',
          ja: 'ARK Innovation ETF',
        },
        desc: {
          zh: '木头姐管理的创新科技基金，重仓Tesla、基因编辑、AI等前沿领域。',
          en: 'Cathie Wood\'s innovation fund. Heavy on Tesla, gene editing, AI, and frontier tech.',
          ja: 'キャシー・ウッドが運用するイノベーションファンド。Tesla、遺伝子編集、AI等に注力。',
        },
        why: {
          zh: '如果你看好科技革命但不知道买哪只股票，ARKK帮你选。注意：波动极大，适合能承受风险的人。',
          en: 'If you believe in the tech revolution but don\'t know which stocks to pick. Warning: extremely volatile.',
          ja: 'テック革命を信じるが銘柄選びに迷う人に。注意：変動がとても大きい。',
        },
        tip: {
          zh: '不建议全仓ARKK，可以用总资金的5-10%配置，作为"卫星持仓"。',
          en: 'Don\'t go all-in on ARKK. Allocate 5-10% as a "satellite" position.',
          ja: 'ARKK一本に集中しないこと。全資産の5-10%を「サテライト枠」として配置。',
        },
      },
      {
        ticker: 'VXUS',
        name: {
          zh: 'Vanguard 全球（除美国）ETF',
          en: 'Vanguard Total Intl Stock ETF',
          ja: 'Vanguard 米国外株式 ETF',
        },
        desc: {
          zh: '覆盖美国以外的全球市场。达利欧推崇分散投资，不把鸡蛋都放在美国。',
          en: 'Covers global markets excluding the US. Dalio advocates diversification beyond America.',
          ja: '米国以外の世界市場をカバー。ダリオが推奨する地域分散投資。',
        },
        why: {
          zh: 'VTI + VXUS = 全球股票市场。推荐比例 60%美国 + 40%全球，实现真正的全球分散。',
          en: 'VTI + VXUS = global stock market. Suggested: 60% US + 40% intl for true global diversification.',
          ja: 'VTI + VXUS = 世界株式市場。60%米国 + 40%国際で真のグローバル分散。',
        },
      },
    ],
  },
  advanced: {
    items: [
      {
        ticker: 'VIC',
        name: {
          zh: 'Value Investors Club',
          en: 'Value Investors Club',
          ja: 'Value Investors Club',
        },
        desc: {
          zh: '顶级价值投资者社区（valueinvestorsclub.com），会员分享深度个股分析报告。',
          en: 'An elite value investing community (valueinvestorsclub.com) where members share deep stock analysis.',
          ja: 'トップレベルのバリュー投資家コミュニティ。メンバーが深い個別銘柄分析を共有。',
        },
        why: {
          zh: '巴菲特风格的投资实战场。这里的分析师真金白银下注，不是纸上谈兵。学习独立分析公司的好地方。',
          en: 'Buffett-style investing in practice. Analysts here put real money behind their ideas. Great for learning independent analysis.',
          ja: 'バフェット式投資の実践の場。アナリストは自分のお金を賭けている。独立分析を学ぶのに最適。',
        },
        tip: {
          zh: '需要申请会员。可以先看过期的免费报告（45天后公开），学习他们的分析框架。',
          en: 'Membership required. Start with expired free reports (public after 45 days) to learn their analytical framework.',
          ja: '会員制。まずは45日後に公開される無料レポートで分析フレームワークを学びましょう。',
        },
      },
      {
        ticker: 'SEC 13F',
        name: {
          zh: '跟踪大师持仓',
          en: 'Follow the Masters\' Holdings',
          ja: 'マスターの保有銘柄を追跡',
        },
        desc: {
          zh: '每季度查看巴菲特、达利欧等人的13F报告，了解他们最新买了什么。本站"持仓对比"Tab已经帮你整理好了。',
          en: 'Check Buffett and Dalio\'s quarterly 13F filings to see what they\'re buying. Our "Holdings" tab has it ready for you.',
          ja: 'バフェットやダリオの四半期13F報告をチェック。「保有比較」タブで整理済み。',
        },
        why: {
          zh: '站在巨人的肩膀上。大师的持仓变化往往暗示他们对市场的最新判断。',
          en: 'Stand on the shoulders of giants. Changes in masters\' holdings often signal their latest market views.',
          ja: '巨人の肩に立つ。マスターの持ち株変化は最新の市場判断を示唆します。',
        },
      },
      {
        ticker: 'BRK.B',
        name: {
          zh: 'Berkshire Hathaway B股',
          en: 'Berkshire Hathaway Class B',
          ja: 'バークシャー・ハサウェイ B株',
        },
        desc: {
          zh: '直接买巴菲特的公司股票！等于让巴菲特帮你管钱，无需管理费。',
          en: 'Buy Buffett\'s company directly! It\'s like having Buffett manage your money, with no management fee.',
          ja: 'バフェットの会社の株を直接購入！バフェットに資金運用を任せるのと同じ、管理費不要。',
        },
        why: {
          zh: 'BRK.B约$500一股（比A股$70万便宜），包含保险、能源、铁路等优质企业。巴菲特60年年化约20%。',
          en: 'BRK.B ~$500/share (vs A shares at $700K). Includes insurance, energy, railroads. Buffett\'s 60-year CAGR: ~20%.',
          ja: 'BRK.B約$500/株（A株$70万と比較）。保険、エネルギー、鉄道等の優良企業を含む。バフェットの60年平均年間リターン約20%。',
        },
      },
    ],
  },
}

function t(obj: { zh: string; en: string; ja: string }, lang: Lang) {
  return obj[lang]
}

function LevelSection({
  level,
  titleKey,
  descKey,
  color,
  lang,
}: {
  level: GuideLevel
  titleKey: string
  descKey: string
  color: string
  lang: Lang
}) {
  return (
    <div>
      <h3 className={`text-base font-semibold ${color} mb-1`}>{titleKey}</h3>
      <p className="text-xs text-text-secondary mb-4">{descKey}</p>
      <div className="space-y-3">
        {level.items.map((item) => (
          <div
            key={item.ticker}
            className="bg-white rounded-xl p-5 border border-morandi-border/30"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono font-bold text-morandi-blue bg-morandi-blue/10 px-2 py-0.5 rounded">
                {item.ticker}
              </span>
              <span className="text-sm font-medium text-text-primary">
                {t(item.name, lang)}
              </span>
            </div>
            <p className="text-sm text-text-primary/80 leading-relaxed mb-3">
              {t(item.desc, lang)}
            </p>
            <div className="bg-morandi-bg/50 rounded-lg p-3 text-xs space-y-2">
              <div>
                <span className="font-medium text-morandi-blue">
                  {lang === 'zh' ? '为什么推荐' : lang === 'en' ? 'Why this' : 'おすすめ理由'}
                </span>
                <p className="text-text-primary/75 mt-0.5 leading-relaxed">
                  {t(item.why, lang)}
                </p>
              </div>
              {item.tip && (
                <div>
                  <span className="font-medium text-amber-600">
                    {lang === 'zh' ? '小贴士' : lang === 'en' ? 'Tip' : 'ヒント'}
                  </span>
                  <p className="text-text-primary/75 mt-0.5 leading-relaxed">
                    {t(item.tip, lang)}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function InvestmentGuide() {
  const { lang, t: ui } = useLanguage()

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <LevelSection
        level={levels.beginner}
        titleKey={ui.guideBeginnerTitle}
        descKey={ui.guideBeginnerDesc}
        color="text-green-700"
        lang={lang}
      />

      <LevelSection
        level={levels.intermediate}
        titleKey={ui.guideIntermediateTitle}
        descKey={ui.guideIntermediateDesc}
        color="text-morandi-blue"
        lang={lang}
      />

      <LevelSection
        level={levels.advanced}
        titleKey={ui.guideAdvancedTitle}
        descKey={ui.guideAdvancedDesc}
        color="text-amber-700"
        lang={lang}
      />

      <div className="text-center py-4 text-xs text-text-secondary/60 border-t border-morandi-border/30">
        {ui.guideRiskNote}
      </div>
    </div>
  )
}
