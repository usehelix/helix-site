/*
  Source of truth for the published X article and its reception.
  Engagement numbers are a manual snapshot — update SNAPSHOT_DATE whenever
  you refresh them so anything that cites this page stays honest.
*/

export const ARTICLE = {
  title: 'AI Agents Have No Memory for Failure. So We Gave Them One.',
  dek: 'Models get smarter every year. Agent reliability barely moves. Helix is the self-healing runtime that turns every failure into a fix your agent never has to relearn.',
  publishedOn: 'April 14, 2026',
  publishedOnISO: '2026-04-14',
  venue: 'X (Articles)',
  url: 'https://x.com/dapanji_eth/status/2044088577773154722',
  authors: [
    { name: 'Nicholas', handle: '@dapanji_eth', href: 'https://x.com/dapanji_eth' },
    { name: 'Adrian', handle: '@HaimoBai', href: 'https://x.com/HaimoBai' },
  ],
} as const

export const SNAPSHOT_DATE = 'August 4, 2026'

/*
  Quote-post from Kevin Leffew. He is a co-author of the x402 whitepaper, which
  is why his read of the piece is worth surfacing above the general reception.
  `org` is his employer, not a co-signer — Coinbase Developer Platform as an
  account did not post this, so don't render it as an organizational endorsement.
*/
export const ENDORSEMENT = {
  name: 'Kevin Leffew',
  handle: '@kleffew94',
  href: 'https://x.com/kleffew94',
  role: 'GTM Lead',
  org: 'Coinbase Developer Platform',
  orgHref: 'https://x.com/CoinbaseDev',
  credential: 'Co-author of the x402 whitepaper',
  url: 'https://x.com/kleffew94/status/2044089936983556422',
  postedOn: 'April 14, 2026',
  views: '8,474',
  quote:
    'As agents start paying for APIs, data, and compute via x402, reliability becomes an economic problem too, not just a reasoning one.\n\nHelix points at an important next layer: agents that don’t just pay autonomously, but learn from failures and improve how they spend over time.',
  /** Short form for the homepage card. */
  pullQuote: 'Helix points at an important next layer.',
  screenshot: '/press/x-coinbase-quote.png',
} as const

export type Metric = { value: string; label: string; detail?: string }

export const METRICS: Metric[] = [
  { value: '178K', label: 'Impressions', detail: 'organic, no paid distribution' },
  { value: '363', label: 'Likes' },
  { value: '57', label: 'Reposts', detail: '199 bookmarks' },
  { value: '61', label: 'Replies', detail: 'incl. 5 technical threads' },
]

export type Comment = {
  name: string
  handle: string
  text: string
  likes?: number
  /** Reply from the article author, when the thread went deeper. */
  reply?: string
  /** Shown as a small label on the card. */
  tag?: 'Question' | 'Practitioner' | 'Signal' | 'Critique'
  /** Set when `text` is trimmed from a longer reply. */
  excerpt?: boolean
}

/*
  20 selected replies from the 61 on the original thread. Spam, giveaway bait,
  and unrelated self-promotion are excluded; everything else is verbatim.
*/
export const COMMENTS: Comment[] = [
  {
    name: 'Rowan Z',
    handle: '@rowanzhou',
    likes: 7,
    tag: 'Practitioner',
    text: "wrap(yourFunction, { mode: 'auto' })\n\nthe self-fixing error feature looks interesting",
  },
  {
    name: 'Ccxi rou',
    handle: '@CCMomentibles',
    likes: 6,
    tag: 'Signal',
    text: 'agents need state, not just intelligence',
  },
  {
    name: '9xiner',
    handle: '@9xiner1',
    likes: 5,
    tag: 'Signal',
    text: 'so instead of making agents smarter, we probably need to make them remember first',
  },
  {
    name: 'Pudding Hsu',
    handle: '@pomupomupuddin_',
    likes: 4,
    tag: 'Practitioner',
    text: 'My agent every single retry: "whoa a new error." It is not new. It has never been new.',
  },
  {
    name: 'Dusty Collectibles.eth',
    handle: '@Dustysrndb',
    likes: 4,
    tag: 'Signal',
    text: 'the Gene Map idea is genuinely clever. RL scoring on fixes is the part nobody else is doing',
  },
  {
    name: '𝙻.𝙺.',
    handle: '@guwrj1cafuIjPyx',
    likes: 3,
    tag: 'Question',
    text: 'what happens when two agents hit conflicting fixes for the same error pattern in the shared map? is there a consensus mechanism or does higher Q-value just win',
    reply:
      "Right now the Gene Map is local — each agent maintains its own, so no conflicts. For the shared version (what we're building toward), it's not consensus, it's reinforcement learning. Both fixes get stored with their own Q-values, and every time either strategy is used the outcome updates the score.",
  },
  {
    name: 'Silas K.',
    handle: '@Silas20267845',
    likes: 3,
    tag: 'Question',
    text: 'how do you handle Q-value staleness though. a fix that worked 10k times last month can be completely wrong the second a contract upgrades or an API deprecates a field. does the map decay or re-verify on a schedule',
  },
  {
    name: 'Mei Wu',
    handle: '@meiwoo_',
    likes: 3,
    tag: 'Signal',
    text: 'goldfish memory agents — too real',
  },
  {
    name: 'Emma',
    handle: '@Emma34746450',
    likes: 3,
    tag: 'Practitioner',
    text: '我们之前有个 runbook 就是 "记住 Stripe idempotency key 会在 3 种情况下骗你"。一个结构化的 Gene Map 早几个月出现能省我一整个 quarter。',
  },
  {
    name: 'Prince Kumar',
    handle: '@PrinceK10366014',
    likes: 3,
    tag: 'Practitioner',
    text: "selfishly excited about the x402 coverage. most retry libs treat execution reverted as a black box and just burn gas hoping something changes. pattern matching on revert reasons is the hacky regex layer i've been writing by hand for months, glad someone's doing it properly",
  },
  {
    name: '大漂亮的狗',
    handle: '@GiantCutie888',
    likes: 3,
    tag: 'Signal',
    text: 'love it keep going my twin!',
  },
  {
    name: '牙疼却爱吃糖',
    handle: '@dennisdeister',
    likes: 2,
    tag: 'Practitioner',
    text: 'Coinbase x402 + monad + privy all in the test suite — the ecosystem choices here are deliberate',
  },
  {
    name: 'Satyabrat Singh',
    handle: '@satyabratsingh',
    likes: 2,
    tag: 'Question',
    text: 'Looks nice, would you have more details about implementation? Any paper?',
    reply:
      'Not yet — the paper is listed on our roadmap in GitHub. Right now we just want more people using the SDK.',
  },
  {
    name: 'larry',
    handle: '@predexonIntern',
    likes: 2,
    tag: 'Signal',
    text: 'Super cool!',
    reply: 'Love to get your thoughts after using it!',
  },
  {
    name: 'Jiacheng Guo',
    handle: '@JiachengGu50887',
    likes: 1,
    tag: 'Signal',
    text: 'Looking forward to the shared Gene Map and more on-chain eval data in the future! Keep building',
    reply: 'Building for the agentic future.',
  },
  {
    name: 'Michel aka Agent B',
    handle: '@MichelIvan92347',
    likes: 1,
    tag: 'Signal',
    text: 'Interesting work Nicholas. Thanks for sharing. Bravo to the team!',
    reply: 'Thank you! Love to hear your feedback after usage.',
  },
  {
    name: 'Ken Wattana',
    handle: '@KenWattana',
    likes: 1,
    tag: 'Signal',
    text: 'Nice work! Context is key',
  },
  {
    name: 'Diamond',
    handle: '@Diamondweb_3',
    likes: 1,
    tag: 'Signal',
    text: 'giving agents memory is the real unlock',
  },
  {
    name: 'GRAAL',
    handle: '@manuel_lon',
    likes: 1,
    tag: 'Signal',
    text: "IMMUNE SYSTEM for agents — let's go",
  },
  {
    name: 'rui da silva',
    handle: '@ruidasilva',
    tag: 'Critique',
    excerpt: true,
    text: "Most agents today do behave like stateless loops, rediscovering the same failures with no memory or shared learning. But I think this is only half the issue. You're optimizing post-failure recovery, when the deeper problem is that agent execution itself isn't constrained by any deterministic invariants… Make execution conditional on verifiable preconditions, so invalid actions simply can't happen. Then recovery becomes an optimization problem, not a correctness problem.",
  },
]
