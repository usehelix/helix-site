import type { Metadata } from 'next'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { Button } from '@/components/ui/Button'
import { CodeBlock, Code, TS, Bash } from '@/components/docs/CodeBlock'
import { CommentWall } from '@/components/article/CommentWall'
import { ARTICLE, METRICS, SNAPSHOT_DATE, COMMENTS, ENDORSEMENT } from '@/lib/article'
import { LINKS } from '@/lib/config'

export const metadata: Metadata = {
  title: ARTICLE.title,
  description: ARTICLE.dek,
  openGraph: {
    type: 'article',
    title: ARTICLE.title,
    description: ARTICLE.dek,
    url: '/article',
    publishedTime: ARTICLE.publishedOnISO,
    images: [{ url: '/press/article-fig1.jpg', width: 1600, height: 640, alt: ARTICLE.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: ARTICLE.title,
    description: ARTICLE.dek,
    images: ['/press/article-fig1.jpg'],
  },
  alternates: { canonical: '/article' },
}

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 mt-12 text-[24px] font-semibold leading-[1.2] tracking-h2 text-fg">
      {children}
    </h2>
  )
}

function P({ children }: { children: ReactNode }) {
  return <p className="mb-5 text-[16.5px] leading-[1.72] text-fg-2">{children}</p>
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="mb-6 text-[18px] leading-[1.65] text-fg">{children}</p>
}

function Pull({ children }: { children: ReactNode }) {
  return (
    <p className="my-8 border-l-2 border-indigo pl-5 text-[19px] font-medium leading-[1.5] tracking-[-0.015em] text-fg">
      {children}
    </p>
  )
}

function Figure({
  src,
  alt,
  caption,
  width,
  height,
  priority,
}: {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  priority?: boolean
}) {
  return (
    <figure className="my-9">
      <div className="overflow-hidden rounded-[12px] border border-border bg-bg-muted">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes="(max-width: 800px) 100vw, 760px"
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-2.5 text-[13px] leading-[1.5] text-fg-3">{caption}</figcaption>
    </figure>
  )
}

export default function ArticlePage() {
  return (
    <>
      <Nav />
      <main className="relative pb-24">
        <div className="mx-auto max-w-[760px] px-7">
          {/* 1. Masthead */}
          <section className="pt-20">
            <SectionEyebrow>Published article</SectionEyebrow>
            <h1 className="mb-5 text-[40px] font-bold leading-[1.06] tracking-h1 text-fg">
              {ARTICLE.title}
            </h1>
            <p className="mb-7 max-w-[620px] text-[17px] leading-[1.6] text-fg-2">{ARTICLE.dek}</p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-border py-4 font-mono text-[12px] text-fg-3">
              <span>
                By{' '}
                {ARTICLE.authors.map((a, i) => (
                  <span key={a.handle}>
                    {i > 0 ? ' & ' : ''}
                    <a
                      href={a.href}
                      target="_blank"
                      rel="noopener"
                      className="text-fg-2 no-underline hover:text-indigo"
                    >
                      {a.name} {a.handle}
                    </a>
                  </span>
                ))}
              </span>
              <span className="text-fg-5">·</span>
              <time dateTime={ARTICLE.publishedOnISO}>{ARTICLE.publishedOn}</time>
              <span className="text-fg-5">·</span>
              <span>Originally published on {ARTICLE.venue}</span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Button variant="primary" size="md" href={ARTICLE.url} external>
                Read the original on X ↗
              </Button>
              <Button variant="secondary" size="md" href={LINKS.github} external>
                GitHub repo ↗
              </Button>
            </div>
          </section>

          {/* 2. Compact reception strip — full proof lives below the article */}
          <div className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12px] text-fg-3">
            {METRICS.map((m, i) => (
              <span key={m.label}>
                {i > 0 ? <span className="mr-2.5 text-fg-5">·</span> : null}
                <span className="font-semibold text-fg">{m.value}</span>{' '}
                <span className="lowercase">{m.label}</span>
              </span>
            ))}
            <span className="text-fg-5">·</span>
            <a href="#reception" className="text-indigo no-underline hover:underline">
              proof ↓
            </a>
          </div>

          {/* 3. The article */}
          <article className="mt-12">
            <Figure
              src="/press/article-fig1.jpg"
              alt="A goldfish rendered as translucent circuitry — superhuman intelligence with goldfish memory"
              caption="Superhuman intelligence, goldfish memory."
              width={1600}
              height={640}
              priority
            />

            <Lead>
              88% of AI agents never make it to production. Not because they&rsquo;re not smart
              enough, but because they keep breaking in the same ways, and never learn from it.
            </Lead>

            <P>
              Y Combinator&rsquo;s latest batch has more agent-first companies than any prior
              cohort. a16z just published their &ldquo;agents are the new apps&rdquo; thesis.
              Everyone is building agents. Almost nobody is building the infrastructure to keep them
              running.
            </P>

            <Figure
              src="/press/article-fig2.jpg"
              alt="Chart: model intelligence benchmark scores climb from 30% to 92% between 2022 and 2026 while agent production reliability stays near 5–12%"
              caption="Models get smarter every year. Agent reliability barely moves. Sources: Grand View Research, Digital Applied (March 2026, n=650), McKinsey/Gartner."
              width={1400}
              height={984}
            />

            <P>
              An agent that works in a demo breaks in production. An error that was fixed on Tuesday
              is rediscovered from scratch on Wednesday. Every agent, everywhere, is solving the
              same problems alone — no memory, no shared knowledge, no immune system.
            </P>

            <Pull>
              The model got smarter. Your agent&rsquo;s memory still resets every time it runs.
            </Pull>

            <P>
              We&rsquo;ve been building agents with superhuman intelligence but goldfish memory.
              Today we&rsquo;re open sourcing the fix.
            </P>

            <H2>Helix</H2>
            <P>Today, most teams handle agent failures in one of three ways:</P>
            <ul className="mb-6 space-y-2.5 text-[16.5px] leading-[1.65] text-fg-2">
              <li className="flex gap-3">
                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-fg-4" />
                <span>
                  <strong className="font-semibold text-fg">Blind retry</strong> — works 30% of the
                  time, wastes resources the other 70%
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-fg-4" />
                <span>
                  <strong className="font-semibold text-fg">LLM diagnosis</strong> — works but slow
                  (2+ seconds) and expensive at scale
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-fg-4" />
                <span>
                  <strong className="font-semibold text-fg">Manual error handling</strong> — works
                  but doesn&rsquo;t scale, breaks on new errors
                </span>
              </li>
            </ul>

            <P>
              Helix is the fourth option. It&rsquo;s a self-healing runtime that wraps any async
              function — API calls, x402 payments, tool use, database queries — and adds a 6-stage
              repair pipeline:
            </P>

            <div className="my-7 overflow-x-auto rounded-[10px] border border-border bg-bg-muted px-5 py-4">
              <div className="whitespace-nowrap font-mono text-[12.5px] text-fg-2">
                Error → <span className="text-indigo">Perceive</span> →{' '}
                <span className="text-indigo">Construct</span> →{' '}
                <span className="text-indigo">Evaluate</span> →{' '}
                <span className="text-indigo">Commit</span> →{' '}
                <span className="text-indigo">Verify</span> →{' '}
                <span className="text-indigo">Gene Map</span>
              </div>
            </div>

            <dl className="mb-7 space-y-3 text-[16px] leading-[1.6] text-fg-2">
              {[
                ['Perceive', 'What broke? Classify the error by type, platform, and context.'],
                [
                  'Construct',
                  'Generate candidate fixes — retry with backoff, refresh the token, adjust parameters, split the request.',
                ],
                ['Evaluate', 'Score each candidate by likelihood of success, cost, and safety.'],
                ['Commit', 'Execute the highest-scoring fix.'],
                ['Verify', 'Did it work? Feed the outcome back.'],
                [
                  'Gene Map',
                  'Store the fix in a local knowledge base, scored by reinforcement learning.',
                ],
              ].map(([term, def]) => (
                <div key={term}>
                  <dt className="inline font-semibold text-fg">{term}: </dt>
                  <dd className="inline">{def}</dd>
                </div>
              ))}
            </dl>

            <P>
              The Gene Map is the key idea. Every fix gets stored with a Q-value — a score that
              updates based on real outcomes. Strategies that work get promoted. Strategies that
              fail get demoted. The knowledge base gets smarter with every failure.
            </P>

            <P>
              The first time your agent hits a new error: 2,140ms to diagnose and repair, 1 LLM
              call. The second time: 1.1ms. Zero LLM calls. Zero cost. The Gene Map already knows.
            </P>

            <Pull>That&rsquo;s not a retry. That&rsquo;s an immune system.</Pull>

            <P>
              <strong className="font-semibold text-fg">Example:</strong> an x402 payment agent on
              Base hits a Uniswap swap revert. The EVM returns a bare{' '}
              <Code>execution reverted</Code> — no error message, no context. We tested 5 frontier
              LLMs including GPT-5.4 on this exact error: none could classify it correctly. Helix
              pattern-matches it to <Code>slippage_too_tight</Code> in under 50ms, lowers{' '}
              <Code>amountOutMinimum</Code>, resubmits. GPT-5.4 failed all 3. Helix succeeded all 3.
              Full study with 1,100+ on-chain transactions dropping soon.
            </P>

            <H2>Three lines to use Helix</H2>
            <div className="my-6">
              <CodeBlock language="ts">
                <TS>{`import { wrap } from '@helix-agent/core';

const safe = wrap(myFunction, { mode: 'auto' });
await safe(args);`}</TS>
              </CodeBlock>
            </div>
            <P>
              Wrap any async function. Three modes: <Code>observe</Code> (monitor only),{' '}
              <Code>auto</Code> (fix and retry), <Code>full</Code> (restructure execution).
            </P>

            <H2>The numbers</H2>
            <P>
              We ran Helix against 50 agentic payment error scenarios across four platforms (x402 by
              Coinbase, Tempo, Monad, and Privy):
            </P>
            <p className="mb-7 rounded-[10px] border border-border bg-bg-muted px-5 py-4 font-mono text-[12.5px] leading-[1.9] text-fg-2">
              Nonce: 6 · Gas/fee: 6 · Auth/session: 5 · Network: 8 · AA/paymaster: 5 · Novel: 10 ·
              Repeat: 5 · Success: 5
            </p>

            <div className="mb-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[12px] border border-border bg-bg p-6">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-3">
                  Without Helix — naive retry
                </div>
                <ul className="space-y-1.5 font-mono text-[13px] text-fg-2">
                  <li>54 LLM calls for diagnosis</li>
                  <li>$0.49 inference cost</li>
                  <li>$3.65 wasted on failed executions</li>
                  <li>2,140ms avg time to repair</li>
                </ul>
              </div>
              <div className="rounded-[12px] border border-indigo/25 bg-indigo-soft p-6">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-indigo">
                  With Helix — Gene Map warm
                </div>
                <ul className="space-y-1.5 font-mono text-[13px] text-fg-2">
                  <li>0 LLM calls</li>
                  <li>$0.00 inference cost</li>
                  <li>$2.26 total cost</li>
                  <li>1.1ms avg time to repair</li>
                </ul>
              </div>
            </div>

            <P>
              2,000× faster. 100% cost reduction on diagnosis. The agent isn&rsquo;t retrying,
              it&rsquo;s recalling a proven fix from memory.
            </P>
            <p className="mb-5 text-[14px] leading-[1.6] text-fg-3">
              Costs modeled on Sonnet API pricing and network transaction fees. The full eval
              harness can be reproduced in 5 minutes.
            </p>

            <H2>Won&rsquo;t models just get better?</H2>
            <P>
              Even a brilliant doctor still has an immune system — not because the immune system is
              smarter, but because going to the doctor for every cold is slow, expensive, and
              doesn&rsquo;t scale. Helix handles routine failures in 1ms so the model only gets
              called when it&rsquo;s actually needed.
            </P>

            <H2>What&rsquo;s next</H2>
            <P>
              The current release is a local runtime — the Gene Map lives on your machine. But the
              vision is bigger. Imagine a shared Gene Map where every agent&rsquo;s failure makes
              every other agent more resilient. Your agent hits an error that 10,000 other agents
              have already solved. Instead of diagnosing from scratch, it pulls a verified fix in
              1ms.
            </P>
            <P>
              That&rsquo;s the network effect we&rsquo;re building toward: a collective immune
              system for the agent economy. Every failure, everywhere, makes the entire network
              stronger. With protocols like x402 enabling agents to pay for tools, data, and compute
              at request time, the Gene Map learns more than technical fixes — it learns when
              spending $0.02 on a paid fallback provider beats 5 free retries. Self-healing meets
              economic autonomy.
            </P>

            <H2>Try it</H2>
            <div className="my-6">
              <CodeBlock language="bash">
                <Bash>{`npm install @helix-agent/core`}</Bash>
              </CodeBlock>
            </div>
            <P>
              Also available on PyPI (<Code>pip install helix-agent-sdk</Code>) and Docker. If
              you&rsquo;re building AI agents and tired of debugging the same failures, try wrapping
              one function. That&rsquo;s all it takes.
            </P>

            <Pull>Fix once, immune forever.</Pull>

            <p className="mt-10 border-t border-border pt-5 text-[13px] leading-[1.6] text-fg-3">
              Sources: Digital Applied / McKinsey / Gartner (88% failure rate); Deloitte 2026 State
              of AI in Enterprise.
            </p>
          </article>
        </div>

        {/* 4. Reception — the citable numbers + the screenshot behind them */}
        <section id="reception" className="mx-auto mt-16 scroll-mt-24 max-w-[760px] px-7">
          <SectionEyebrow>Reception</SectionEyebrow>
          <h2 className="mb-3 text-[28px] font-semibold leading-[1.12] tracking-h2 text-fg">
            How it landed.
          </h2>
          <p className="mb-8 max-w-[600px] text-[15.5px] leading-[1.6] text-fg-2">
            Organic reach on X, no paid distribution. Numbers below are a manual snapshot from{' '}
            {SNAPSHOT_DATE} — the screenshot is the frame they came from, so anything citing this
            page can be checked against the source.
          </p>

          {/* Quote-post from a named x402 author — the strongest single signal. */}
          <figure className="mb-6 overflow-hidden rounded-[12px] border border-indigo/25 bg-indigo-soft">
            <div className="grid md:grid-cols-[1fr_300px]">
              <div className="p-7">
                <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.06em] text-indigo">
                  Quoted by
                </div>
                <blockquote className="mb-5 whitespace-pre-line text-[16px] leading-[1.6] tracking-[-0.01em] text-fg">
                  {ENDORSEMENT.quote}
                </blockquote>
                <figcaption className="text-[13.5px] leading-[1.55] text-fg-2">
                  <a
                    href={ENDORSEMENT.href}
                    target="_blank"
                    rel="noopener"
                    className="font-semibold text-fg no-underline hover:text-indigo"
                  >
                    {ENDORSEMENT.name}
                  </a>{' '}
                  <span className="font-mono text-[12.5px] text-fg-3">{ENDORSEMENT.handle}</span>
                  <br />
                  {ENDORSEMENT.role},{' '}
                  <a
                    href={ENDORSEMENT.orgHref}
                    target="_blank"
                    rel="noopener"
                    className="text-fg-2 no-underline hover:text-indigo"
                  >
                    {ENDORSEMENT.org}
                  </a>
                  <span className="mx-1.5 text-fg-4">·</span>
                  {ENDORSEMENT.credential}
                </figcaption>
                <div className="mt-4 flex flex-wrap items-center gap-x-3 font-mono text-[11.5px] text-fg-3">
                  <span>
                    {ENDORSEMENT.postedOn} · {ENDORSEMENT.views} views
                  </span>
                  <a
                    href={ENDORSEMENT.url}
                    target="_blank"
                    rel="noopener"
                    className="text-indigo no-underline hover:underline"
                  >
                    View on X ↗
                  </a>
                </div>
              </div>
              {/* contain, not cover — the value of this asset is that it stays readable. */}
              <a
                href={ENDORSEMENT.url}
                target="_blank"
                rel="noopener"
                className="relative block min-h-[300px] border-t border-indigo/15 bg-code-bg p-3 md:border-l md:border-t-0"
              >
                <Image
                  src={ENDORSEMENT.screenshot}
                  alt={`Screenshot of ${ENDORSEMENT.name} (${ENDORSEMENT.handle}) quote-posting the Helix article on X`}
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  className="object-contain p-3"
                />
              </a>
            </div>
          </figure>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 rounded-[12px] border border-border bg-bg-muted p-7 sm:grid-cols-4">
            {METRICS.map((m) => (
              <div key={m.label}>
                <dd className="text-[30px] font-bold leading-none tracking-tightest text-fg">
                  {m.value}
                </dd>
                <dt className="mt-1.5 text-[13px] font-medium text-fg-2">{m.label}</dt>
                {m.detail ? (
                  <div className="mt-0.5 text-[12px] leading-[1.4] text-fg-3">{m.detail}</div>
                ) : null}
              </div>
            ))}
          </dl>

          <figure className="mt-6">
            <div className="overflow-hidden rounded-[12px] border border-border-2 bg-code-bg">
              <Image
                src="/press/x-post-stats.png"
                alt={`Screenshot of the original post on X showing 61 replies, 57 reposts, 363 likes and 178K impressions on "${ARTICLE.title}"`}
                width={1136}
                height={910}
                sizes="(max-width: 800px) 100vw, 700px"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] leading-[1.5] text-fg-3">
              <span>
                Original post on X — 61 replies · 57 reposts · 363 likes · 178K impressions.
                Captured {SNAPSHOT_DATE}.
              </span>
              <a
                href="/press/x-post-stats.png"
                download
                className="text-indigo no-underline hover:underline"
              >
                Download image ↓
              </a>
            </figcaption>
          </figure>

          {/* Ready-to-paste citation for decks, letters, and applications. */}
          <div className="mt-6 rounded-[12px] border border-border bg-bg p-6">
            <div className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-3">
              Cite it like this
            </div>
            {/* break-words so the trailing URL can't push the page wider on mobile. */}
            <p className="break-words font-mono text-[13px] leading-[1.75] text-fg-2">
              &ldquo;{ARTICLE.title}&rdquo; — Helix, published {ARTICLE.publishedOn} on X.{' '}
              <span className="text-fg">178K impressions</span>, 363 likes, 57 reposts, 199
              bookmarks and 61 replies as of {SNAPSHOT_DATE}, with no paid distribution. Quoted by{' '}
              <span className="text-fg">
                {ENDORSEMENT.name}, {ENDORSEMENT.role} at {ENDORSEMENT.org}
              </span>{' '}
              and co-author of the x402 whitepaper. {ARTICLE.url}
            </p>
          </div>
        </section>

        {/* 5. Selected comments — wider than the article column */}
        <section id="comments" className="mt-20 scroll-mt-16 border-t border-border bg-bg-muted py-16">
          <div className="mx-auto max-w-container px-7">
            <SectionEyebrow>Selected comments</SectionEyebrow>
            <h2 className="mb-3 max-w-[720px] text-[30px] font-semibold leading-[1.1] tracking-h2 text-fg">
              What builders said back.
            </h2>
            <p className="mb-9 max-w-[600px] text-[15.5px] leading-[1.6] text-fg-2">
              {COMMENTS.length} of the {METRICS[3].value} replies on the original thread, selected
              for signal. Spam and unrelated promotion removed; everything else is verbatim. Where a
              reply opened a real technical thread, our answer is attached.
            </p>
            <CommentWall comments={COMMENTS} />
            <div className="mt-6">
              <Button variant="secondary" size="md" href={`${ARTICLE.url}#comments`} external>
                See all replies on X ↗
              </Button>
            </div>
          </div>
        </section>

        {/* 6. CTA */}
        <section className="mx-auto mt-16 max-w-[760px] px-7">
          <div className="rounded-[12px] border border-border bg-bg p-8 text-center">
            <p className="mb-5 text-[15.5px] text-fg-2">
              Every number in this piece is reproducible. Raw data and methodology live on the
              research page.
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              <Button variant="primary" size="lg" href={LINKS.calendly} external>
                Book a demo →
              </Button>
              <Button variant="secondary" size="lg" href="/research">
                See the research ↗
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
