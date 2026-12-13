// 站点级配置。改域名、改邮箱、改链接都在这一个文件里。
export const SITE = {
  // 绑定自定义域名后，把这里改成 https://你的域名
  url: "https://michaelbeichenhuang.pages.dev",
  name: "Michael Beichen Huang",
  nameZh: "黄北辰",
  role: "Assistant Research Fellow, College of Public Finance and Investment",
  affiliation: "Shanghai University of Finance and Economics",
  affiliationZh: "上海财经大学财税投资学院",
  email: "huangbeichen@mail.shufe.edu.cn",
  // 只放已核实的链接。拿到 Google Scholar / SSRN / ORCID 的地址后加进来，
  // 这些 sameAs 对搜索引擎判断"哪个 Beichen Huang 是你"很关键。
  sameAs: ["https://cpi.sufe.edu.cn/63/4a/c13240a222026/page.htm"],
  sameAsTodo: [
    // "https://scholar.google.com/citations?user=XXXX",
    // "https://papers.ssrn.com/sol3/cf_dev/AbsByAuth.cfm?per_id=XXXX",
    // "https://orcid.org/0000-0000-0000-0000",
  ],
  lastUpdated: "2026-11-02",
};

export const NAV = [
  { href: "/research/", label: "Research" },
  { href: "/publications/", label: "Publications" },
  { href: "/teaching/", label: "Teaching" },
  { href: "/cv/", label: "CV" },
  { href: "/zh/", label: "中文" },
];
