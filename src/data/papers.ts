// 论文数据。新增一篇论文 = 复制一个对象、改字段、存盘，构建时会自动生成独立页面和 sitemap 条目。
// status：published / rr（修改后再审）/ working（工作论文）/ inprogress（进行中的工作）

export type Paper = {
  slug: string; // 会成为网址 /research/<slug>/
  title: string; // 页面 H1，必须与期刊页或 SSRN 页完全一致
  titleEn?: string; // 中文论文请同时给英文标题，两条都能被检索到
  hook: string; // 一句话概括，研究页和论文页顶部显示
  hookZh?: string; // 中文页用的一句话概括
  authors: string[];
  bylineEn?: string; // 展示用作者行（英文），覆盖 authors，用于作者顺序未定等场合
  bylineZh?: string; // 展示用作者行（中文）
  note?: string; // 附加说明，如「作者贡献等同、按字母排序」
  status: "published" | "rr" | "working" | "inprogress";
  venue?: string;
  year: string;
  volume?: string;
  pages?: string;
  doi?: string;
  ssrn?: string;
  pdf?: string;
  pdfLabel?: string; // PDF 链接文字，默认 Download PDF
  abstract: string;
  keywords?: string[];
  jel?: string[];
  topics: string[];
  presentations?: string[];
  bibtex: string;
};

export type PaperFigure = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

// 每项研究配一张来自论文或报告的代表性图片，研究总页和论文详情页共用。
export const PAPER_FIGURES: Record<string, PaperFigure> = {
  "policy-orientation-official-turnover-bankruptcy": {
    src: "/images/research/official-turnover-bankruptcy-trends.png",
    alt: "2014至2019年，改革后更换与未更换市委书记的城市受理破产案件数变化趋势",
    caption:
      "Bankruptcy filings after the 2016 reform, comparing cities with and without a change of party secretary.",
    width: 2078,
    height: 1468,
  },
  "bankruptcy-resolution-corporate-debt-maturity": {
    src: "/images/research/bankruptcy-efficiency-creditor-coordination.png",
    alt: "低破产效率与高破产效率情形下，债务清偿顺序和债权人受偿方式对比",
    caption:
      "Creditor coordination under low versus high bankruptcy efficiency.",
    width: 2138,
    height: 1528,
  },
  "distributive-effects-online-judicial-auctions": {
    src: "/images/research/online-judicial-auctions-gdp.png",
    alt: "2012至2020年中国司法拍卖成交额占GDP比重的柱状图",
    caption: "Judicial auction transactions as a share of China's GDP, 2012–2020.",
    width: 1772,
    height: 1246,
  },
  "blacklists-to-bankruptcy-personal-insolvency": {
    src: "/images/research/personal-insolvency-baidu-index.png",
    alt: "地级市个人破产制度推出前后，个人破产百度搜索指数的月度变化",
    caption:
      "Baidu search interest in personal bankruptcy around the introduction of local personal insolvency frameworks.",
    width: 2110,
    height: 1232,
  },
  "social-network-density-bankruptcy-resolution": {
    src: "/images/research/social-network-bankruptcy-tribunals.png",
    alt: "破产审判庭设立前后，破产案件数及其占存续企业和退出企业比例的动态效应",
    caption:
      "Dynamic effects of bankruptcy tribunal establishment on corporate bankruptcy resolution.",
    width: 2802,
    height: 1030,
  },
  "too-insolvent-to-go-bankrupt": {
    src: "/images/research/bankruptcy-trustees-map.png",
    alt: "2017年和2024年中国各城市活跃破产管理人数量，以及两年间变化的分布图",
    caption:
      "Active bankruptcy trustees across Chinese cities in 2017 and 2024, and the change between the two years.",
    width: 2688,
    height: 984,
  },
  "limited-limited-liability": {
    src: "/images/research/entrepreneurship-reentry-event-study.png",
    alt: "企业破产程序完成前后，创始人重新创业概率的事件研究估计结果",
    caption:
      "Entrepreneurship reentry relative to bankruptcy completion, event-study estimates.",
    width: 2098,
    height: 1398,
  },
  "tradeoffs-building-bankruptcy-system": {
    src: "/images/research/debtor-creditor-rights-legal-traditions.png",
    alt: "1805至1910年不同法律传统下债务人权利与债权人权利的变化",
    caption:
      "Debtor and creditor rights across legal traditions, 1805–1910. Source: Sgard (2006).",
    width: 2628,
    height: 1404,
  },
};

export const papers: Paper[] = [
  {
    slug: "policy-orientation-official-turnover-bankruptcy",
    title: "政策导向、官员变更与企业破产——来自裁判文书的证据",
    titleEn:
      "Policy Orientation, Official Turnover, and Corporate Bankruptcy: Evidence from Judicial Documents",
    hook: "After the 2016 central push on bankruptcy reform, cities that received a new top local official saw bankruptcy filings rise about 22 percent more than cities where the incumbent stayed on. Implementation of the reform moved with local personnel.",
    hookZh:
      "2016年中央提出推动企业破产改革之后，当年发生主政官员变更的城市，破产立案数比官员留任的城市多涨约22%。改革的落地程度与地方由谁来执行相关。",
    authors: ["胡佳胤", "黄北辰", "向昊天", "张英广"],
    status: "published",
    venue: "《经济学（季刊）》",
    year: "2024",
    volume: "24(1)",
    doi: "10.13821/j.cnki.ceq.2024.01.07",
    pdf: "/papers/policy-orientation-official-turnover-bankruptcy.pdf",
    abstract:
      "本文首次通过企业破产裁判文书数据探究了中央政策导向和地方官员变更对企业破产的影响。我们利用2016年中央推动企业破产改革的政策目标和各地官员变更的年份差异进行多期双重差分分析，发现2016年之后的官员变更提升了当地企业破产数量，推动了破产制度建设。这一影响在新官员调任自外地或上级单位的样本中更为显著，而在2016年之前不显著，反映出中央政策导向的关键作用。本文揭示出中央与地方关系互动对破产制度建设的重要意义。",
    keywords: ["企业破产", "官员变更", "政策导向"],
    topics: ["Bankruptcy and Judicial Efficiency"],
    bibtex: `@article{hu2024policy,
  author  = {胡佳胤 and 黄北辰 and 向昊天 and 张英广},
  title   = {政策导向、官员变更与企业破产——来自裁判文书的证据},
  journal = {经济学（季刊）},
  volume  = {24},
  number  = {1},
  year    = {2024},
  doi     = {10.13821/j.cnki.ceq.2024.01.07}
}`,
  },
  {
    slug: "bankruptcy-resolution-corporate-debt-maturity",
    title: "Bankruptcy Resolution and Corporate Debt Maturity",
    hook: "Faster courts lengthen debt. When a city opened a specialized bankruptcy tribunal, case duration fell by about 141 days and the long-term debt ratio of listed firms rose 16 percent. A long-term lender's real enemy is not default but dilution by whoever reaches the assets first.",
    hookZh:
      "法院快一点，债就长一点。城市设立专门的破产审判庭后，案件审理周期缩短约141天，上市公司的长期负债率上升16%。长期债权人真正提防的是有人抢在自己前面把资产分走，违约倒在其次。",
    authors: [
      "Zijun Cheng",
      "Jiayin Hu",
      "Michael Beichen Huang",
      "Shijie Zhao",
    ],
    status: "published",
    venue: "China Economic Review",
    year: "2026",
    volume: "95",
    pages: "102636",
    doi: "10.1016/j.chieco.2025.102636",
    pdf: "/papers/bankruptcy-resolution-corporate-debt-maturity.pdf",
    pdfLabel: "Working paper version",
    abstract:
      "We construct a comprehensive bankruptcy database of Chinese firms using a novel data source of judgment files. Concomitant with a new theoretical framework that explicitly differentiates between bankruptcy resolution and other debt enforcement proceedings, we show that improved bankruptcy efficiency benefits long-term creditors by mitigating dilution risks. Empirically, the long-term debt ratio of Chinese firms increases by 16% after the establishment of bankruptcy tribunals. Mechanism tests confirm an increase in bankruptcy filings, a reduction in other debt enforcement proceedings, a higher ratio of asset preservation, and an increased supply of long-term credit from local banks. These shifts in debt maturity structure are associated with enhanced firm investment and increased labor demand. We shed new light on bankruptcy resolution as a previously underappreciated institutional channel through which legal frameworks influence creditor coordination and debt maturity structure.",
    keywords: [
      "corporate bankruptcy",
      "debt maturity",
      "judicial efficiency",
      "creditor coordination",
      "real impact",
    ],
    jel: ["G32", "G33", "G21", "K22", "K40"],
    topics: ["Bankruptcy and Judicial Efficiency"],
    presentations: [
      "Shanghai M&A Finance Research Institute, East China Normal University, November 2024",
    ],
    bibtex: `@article{cheng2026resolution,
  author  = {Cheng, Zijun and Hu, Jiayin and Huang, Michael Beichen and Zhao, Shijie},
  title   = {Bankruptcy Resolution and Corporate Debt Maturity},
  journal = {China Economic Review},
  volume  = {95},
  pages   = {102636},
  year    = {2026},
  doi     = {10.1016/j.chieco.2025.102636}
}`,
  },
  {
    slug: "distributive-effects-online-judicial-auctions",
    title:
      "The Distributive Effects of Online Judicial Auctions on Corporate Credit",
    hook: "When courts moved the auction block online, recoveries rose and defaults fell. The extra credit, though, went almost entirely to large firms; smaller ones were crowded out of a loan pool that never grew. Efficiency and redistribution arrived as a package.",
    hookZh:
      "拍卖场搬到网上，回收率上去了，违约率下来了。多出来的信贷几乎全进了大企业，中小企业在没有变大的池子里被挤出去。效率和再分配是一起来的。",
    authors: [
      "Zijun Cheng",
      "Michael Beichen Huang",
      "Chaoqun Li",
      "Yongwei Ye",
    ],
    status: "published",
    venue: "China Economic Review",
    year: "2026",
    volume: "96",
    pages: "102649",
    doi: "10.1016/j.chieco.2025.102649",
    pdf: "/papers/distributive-effects-online-judicial-auctions.pdf",
    pdfLabel: "Working paper version",
    abstract:
      "This paper investigates the distributional effects of judicial FinTech on corporate financing, leveraging China's staggered adoption of Online Judicial Auctions (OJAs). While the reform successfully enhances creditor protection—boosting auction volumes, prices, and reducing defaults—its benefits accrue unequally. Using a difference-in-differences design with multiple firm-level datasets, we find that listed firms and large firms in the National Tax Survey dataset significantly increase their leverage, whereas small and medium enterprises (SMEs) experience negligible changes in debt, investment, or employment. This heterogeneity is systematically graded by firm size. The credit expansion for large firms is not met by an increase in aggregate bank lending, revealing a short-run inelasticity of credit supply. Consequently, the surge in demand triggers a reallocation of the existing credit pool, crowding out smaller firms, which subsequently face higher borrowing costs. Our findings demonstrate that even efficiency-enhancing judicial reforms can have redistributive consequences, underscoring the critical role of general equilibrium forces and the need for complementary policies to support SMEs.",
    keywords: [
      "online judicial auctions",
      "creditor protection",
      "general equilibrium effect",
      "small and medium enterprises",
    ],
    jel: ["G21", "K11", "O16"],
    topics: ["Bankruptcy and Judicial Efficiency"],
    bibtex: `@article{cheng2026distributive,
  author  = {Cheng, Zijun and Huang, Michael Beichen and Li, Chaoqun and Ye, Yongwei},
  title   = {The Distributive Effects of Online Judicial Auctions on Corporate Credit},
  journal = {China Economic Review},
  volume  = {96},
  pages   = {102649},
  year    = {2026},
  doi     = {10.1016/j.chieco.2025.102649}
}`,
  },
  {
    slug: "blacklists-to-bankruptcy-personal-insolvency",
    title:
      "From Blacklists to Bankruptcy: The Impact of Personal Insolvency Frameworks on Startups",
    hook: "Personal insolvency gives failed entrepreneurs a way back. In pilot cities, small business loan take-up rose 1.3 percent and new firm registrations 9.7 percent, with no offsetting rise in interest rates. Debtor protection can expand credit, not merely forgive it.",
    hookZh:
      "个人破产给失败的创业者留了一条回来的路。试点城市里小微经营贷的获得率上升1.3%，新企业注册量上升9.7%，利率没有跟着涨。债务人保护可以扩张信贷，不必只靠豁免债务。",
    authors: [
      "Zijun Cheng",
      "Michael Beichen Huang",
      "Yufeng Sun",
      "Yongwei Ye",
      "Muyang Zhang",
    ],
    status: "working",
    venue: "SSRN",
    year: "2025",
    ssrn: "5650570",
    pdf: "/papers/blacklists-to-bankruptcy-personal-insolvency.pdf",
    jel: ["G21", "K11", "K35"],
    abstract:
      "This paper studies the economic impact of introducing a personal bankruptcy regime, using China's recent pilot reforms as a natural experiment. We exploit the staggered rollout of personal bankruptcy frameworks across Chinese cities and construct a novel dataset of bankruptcy case filings, combined with survey-based measures of credit access and official firm registration records. Our difference-in-differences estimates show that the reforms significantly improve small business credit access—business loan take-up increases by 1.3% (21% relative to pre-reform mean), with no offsetting rise in interest rates. Effects are concentrated among non-corporate firms, firms with less employees and female entrepreneurs. Moreover, the reform is also associated with a 9.7% increase in new firm registrations. To interpret these findings, we develop a simple but novel theoretical model in which personal bankruptcy reduces the downside risk of entrepreneurial failure while preserving creditor recoveries. These findings underscore how debtor protection policies, when designed to reduce enforcement costs without expanding exemption rights, can enhance credit supply and entrepreneurial activity.",
    keywords: [
      "personal bankruptcy",
      "small business credit",
      "firm entry and entrepreneurship",
    ],
    topics: ["Personal Insolvency and Debt Restructuring"],
    bibtex: `@techreport{cheng2025blacklists,
  author      = {Cheng, Zijun and Huang, Michael Beichen and Sun, Yufeng and Ye, Yongwei and Zhang, Muyang},
  title       = {From Blacklists to Bankruptcy: The Impact of Personal Insolvency Frameworks on Startups},
  institution = {SSRN},
  type        = {Working Paper},
  number      = {5650570},
  year        = {2025}
}`,
  },

  {
    slug: "social-network-density-bankruptcy-resolution",
    title: "社会网络密度与企业破产处置",
    titleEn:
      "Social Network Density and the Resolution of Corporate Bankruptcy",
    hook: "Dense networks keep troubled firms out of court. In cities where the top three surnames hold a larger share of the population, firms enter formal bankruptcy less often; when they do, they arrive as reorganizations rather than liquidations, and ordinary creditors recover more.",
    hookZh:
      "熟人社会里，困境企业不太愿意进法院。前三大姓氏占比越高的城市，企业进入正式破产程序的越少；真进去了，也更多走重整而不是清算，普通债权人的清偿率更高。",
    authors: ["赵诗杰", "黄北辰", "姚洋"],
    bylineEn: "Michael Beichen Huang, with Shijie Zhao and Yang Yao",
    bylineZh: "黄北辰（与赵诗杰、姚洋合作）",
    status: "working",
    year: "2026",
    abstract:
      "We construct a bankruptcy database covering 122,850 corporate bankruptcy cases from 2017 to 2024, drawn from the National Enterprise Bankruptcy Reorganization Case Information Network, and measure local social network density by the population share of each city's three most common surnames. We find that firms in cities with denser social networks enter formal bankruptcy proceedings less often. More importantly, this decline is accompanied by a systematic shift in how distress is resolved: among cases that do reach bankruptcy, a significantly smaller share are initiated by creditors, and cases tilt toward reorganization aimed at preserving going-concern value rather than liquidation. Distressed firms are also more likely to resolve their debts outside the courts, through compromise or mergers and acquisitions. Using the establishment of bankruptcy tribunals and the COVID-19 shock as exogenous variation, we show that when the supply of formal institutions expands or a macroeconomic shock hits, bankruptcy filings grow more slowly in cities with denser networks, and the role of networks in promoting reorganization weakens once formal institutions strengthen. This mechanism also shifts the distribution of value: ordinary creditors recover more in reorganization cases in dense-network cities, and firms in these cities obtain longer debt maturities and more trade credit ex ante. The findings point to a channel through which informal institutions shape the resolution of corporate distress.",
    keywords: ["社会网络密度", "企业破产", "重整", "债务违约处置", "融资约束"],
    topics: ["Informal Institutions and the Boundaries of Bankruptcy"],
    bibtex: `@techreport{huang2026social,
  author = {Huang, Michael Beichen, with Shijie Zhao and Yang Yao},
  title  = {社会网络密度与企业破产处置},
  type   = {Working paper},
  year   = {2026}
}`,
  },

  {
    slug: "too-insolvent-to-go-bankrupt",
    title:
      "Too Insolvent to Go Bankrupt: How Public Financing Makes Bankruptcy Work",
    hook: "Bankruptcy costs money, and some estates cannot pay the bill. Public assistance funds that cover procedural costs raise bankruptcy rates, seed the local trustee market, and let incumbent firms hire and borrow more.",
    hookZh:
      "破产本身要花钱，有些企业的财产连程序费都付不起。政府出资的破产援助基金补上这笔钱之后，破产立案率上升，本地的破产管理人市场被培育起来，存续企业的用工和外部融资也随之增加。",
    authors: ["Michael Beichen Huang", "Yiqi Tang", "Shijie Zhao"],
    note: "Authors contributed equally; listed alphabetically.",
    status: "working",
    year: "2026",
    abstract:
      "Bankruptcy proceedings are typically financed from debtors' estates, potentially limiting access when expected estate values are insufficient to cover procedural costs. We construct a new nationwide dataset linking Chinese bankruptcy cases with termination rulings and trustee appointments. Exploiting the staggered establishment of bankruptcy assistance funds across Chinese cities, we find that public financing significantly increases corporate bankruptcy rates. Among completed cases, the increase is concentrated in cases whose estates cannot cover procedural costs but also extends to cases that ultimately finance themselves, consistent with ex ante protection against procedural funding shortfalls. Public financing also fosters the development of local bankruptcy trustee markets, increasing the number of active trustees, their average caseloads, and the likelihood of new trustee participation. Consistent with a more accessible bankruptcy system, we observe higher employment and greater use of external financing among incumbent firms, as well as increased business entry.",
    topics: ["Bankruptcy and Judicial Efficiency"],
    bibtex: `@techreport{huang2026insolvent,
  author = {Huang, Michael Beichen and Tang, Yiqi and Zhao, Shijie},
  title  = {Too Insolvent to Go Bankrupt: How Public Financing Makes Bankruptcy Work},
  type   = {Working paper},
  year   = {2026}
}`,
  },

  {
    slug: "limited-limited-liability",
    title:
      "The Limited “Limited Liability”: Corporate Bankruptcy and Entrepreneurship Reentry",
    hook: "A corporation's debts are supposed to stop at the corporate veil; in practice they follow the founder. This project asks whether a working bankruptcy system lets failed entrepreneurs re-enter, and whether the ventures they build afterward are any better.",
    hookZh:
      "公司的债务本该止于公司这道面纱，现实中却常常追到创始人头上。这项研究问的是：破产制度能不能让失败的企业家重新创业，以及他们重新创办的企业会不会更好。",
    authors: ["Zijun Cheng", "Michael Beichen Huang", "Yingyue Quan"],
    status: "inprogress",
    year: "2026",
    abstract:
      "This project asks how “limited” limited liability really is in China. When a firm fails, its debts spill over onto individuals through personal guarantees and through restrictions that attach to a company's legal representative and actual controller, so failed entrepreneurs often cannot start again. We study whether a functioning bankruptcy system reverses this: whether it lets failed entrepreneurs re-enter entrepreneurship, and whether the ventures they build afterward are of higher quality. Work in progress.",
    topics: ["Personal Insolvency and Debt Restructuring"],
    bibtex: `@unpublished{cheng2026limited,
  author = {Cheng, Zijun and Huang, Michael Beichen and Quan, Yingyue},
  title  = {The Limited “Limited Liability”: Corporate Bankruptcy and Entrepreneurship Reentry},
  year   = {2026},
  note   = {Work in progress}
}`,
  },

  {
    slug: "tradeoffs-building-bankruptcy-system",
    title: "破产制度建设的权衡：来自中国的证据",
    titleEn:
      "The Trade-offs in Building a Bankruptcy System: Evidence from China",
    hook: "Debt resolution protects creditors first and debtors later. Chinese cities follow the same logic: where entrepreneurs need insurance more and moral hazard is milder, bankruptcy adjudication funds get set up earlier.",
    hookZh:
      "债务清理制度往往先保护债权人、后保护债务人。中国的地级市也循着这条线：越需要为企业家提供保险、道德风险越小的地方，破产审判基金设立得越早。",
    authors: ["黄北辰", "姚洋", "郑东雅"],
    bylineEn: "Michael Beichen Huang, with Yang Yao and Dongya Zheng",
    bylineZh: "黄北辰（与姚洋、郑东雅合作）",
    status: "inprogress",
    year: "2026",
    abstract:
      "Transnational data show that countries tend to prioritize creditor protection early in the design of debt resolution systems and shift toward debtor protection as economies develop. This is consistent with the view that moral hazard from bankruptcy is severe at low levels of development, while the insurance value bankruptcy provides to entrepreneurs matters more later on. Using variation across Chinese prefecture-level cities in the building of local bankruptcy institutions, this paper quantifies the pattern. Bankruptcy adjudication funds, which cover administrator fees in cases with no realizable assets and raise the likelihood that local courts accept a case, are the object of study. Cities with a greater need to provide insurance value to entrepreneurs, and cities where bankruptcy entails less moral hazard, established these funds earlier. The result is robust across specifications and supports the efficiency hypothesis of institutional change.",
    keywords: ["制度变迁", "企业家精神", "道德风险", "效率假说"],
    topics: ["Bankruptcy and Judicial Efficiency"],
    bibtex: `@unpublished{huang2026tradeoffs,
  author = {Huang, Michael Beichen, with Yang Yao and Dongya Zheng},
  title  = {The Trade-offs in Building a Bankruptcy System: Evidence from China},
  year   = {2026},
  note   = {Work in progress}
}`,
  },

  // ── 待启用：确认披露口径后，删掉下面的注释符号即可上线 ──────────────────
  // {
  //   slug: "institutions-for-failure-incentives-for-entry",
  //   title: "Institutions for Failure, Incentives for Entry",
  //   hook: "",
  //   authors: ["Michael Beichen Huang", "Yongwei Ye"],
  //   status: "rr",
  //   venue: "Journal of Economic ... (R&R)",
  //   year: "2026",
  //   abstract: "（摘要待补）",
  //   topics: ["Bankruptcy and Judicial Efficiency"],
  //   bibtex: `@unpublished{huang2026institutions,
  //   author = {Huang, Michael Beichen and Ye, Yongwei},
  //   title  = {Institutions for Failure, Incentives for Entry},
  //   year   = {2026},
  //   note   = {Revise and resubmit}
  // }`,
  // },
];

// 研究方向分组。改这里的措辞就能改变 /research/ 页面的结构。
export const TOPICS: { name: string; blurb: string }[] = [
  {
    name: "Bankruptcy and Judicial Efficiency",
    blurb:
      "China's bankruptcy law dates from 2007; the institutional machinery that makes it work was built afterwards, most visibly after 2016. Specialized tribunals, online judicial auctions and sustained central policy support changed how cases are handled. These papers ask what drives that machinery, how fast it runs once it does, and who ends up holding the claims it produces.",
  },
  {
    name: "Personal Insolvency and Debt Restructuring",
    blurb:
      "The transition is now reaching individuals. A personal insolvency regime is being assembled city by city, and the question of what corporate failure means for the person behind the firm has become unavoidable. This line asks whether debtor protection and a working bankruptcy system expand credit, entry and entrepreneurship, or mainly reshuffle risk onto creditors.",
  },
  {
    name: "Informal Institutions and the Boundaries of Bankruptcy",
    blurb:
      "Formal courts are not the only place where failure gets settled. Where reputation and kinship run deep, troubled firms work things out privately, and the cases that do reach a courtroom arrive already shaped by that prior bargaining. This line measures social network density across Chinese cities to see how much distress resolution never becomes a bankruptcy case at all.",
  },
];

export const byStatus = (s: Paper["status"]) =>
  papers.filter((p) => p.status === s);

export const authorLine = (p: Paper, lang: "en" | "zh" = "en"): string =>
  (lang === "zh" ? p.bylineZh : p.bylineEn) ?? p.authors.join(", ");

export const statusLabel = (p: Paper, lang: "en" | "zh" = "en"): string => {
  if (p.status === "rr")
    return lang === "zh" ? "修改后再审" : "Revise & Resubmit";
  if (p.status === "inprogress")
    return lang === "zh" ? "进行中" : "Work in Progress";
  return lang === "zh" ? "工作论文" : "Working Paper";
};
