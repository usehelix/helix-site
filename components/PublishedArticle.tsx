import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/ui/Reveal'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { Button } from '@/components/ui/Button'
import { ARTICLE, METRICS, SNAPSHOT_DATE, ENDORSEMENT } from '@/lib/article'

export function PublishedArticle() {
  return (
    <section
      id="article"
      className="relative z-10 scroll-mt-14 border-t border-border bg-bg-muted py-16"
    >
      <div className="mx-auto max-w-container px-7">
        <Reveal>
          <SectionEyebrow
            rightSlot={
              <a
                href={ARTICLE.url}
                target="_blank"
                rel="noopener"
                className="text-[11.5px] font-medium normal-case tracking-[0.04em] text-fg-3 no-underline transition-colors hover:text-indigo"
              >
                Original on X ↗
              </a>
            }
          >
            Published article
          </SectionEyebrow>
          <h2 className="mb-3.5 max-w-[720px] text-[38px] font-semibold leading-[1.08] tracking-h2 text-fg">
            The thesis, <span className="text-indigo">in the open.</span>
          </h2>
          <p className="mb-9 max-w-[580px] text-[16px] leading-[1.55] text-fg-2">
            We published the full argument — the benchmark, the architecture, and the cost math — as
            a long-form piece. Here is the article, its reception, and the replies worth reading.
          </p>
        </Reveal>

        <Reveal>
          <article className="grid overflow-hidden rounded-[14px] border border-border bg-bg md:grid-cols-[1.05fr_1fr]">
            <Link href="/article" className="relative block min-h-[220px] bg-code-bg">
              <Image
                src="/press/article-fig1.jpg"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 560px"
                className="object-cover"
              />
            </Link>

            <div className="p-8">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-3">
                {ARTICLE.publishedOn} · {ARTICLE.venue}
              </div>
              <h3 className="mb-3 text-[23px] font-semibold leading-[1.18] tracking-[-0.02em] text-fg">
                <Link href="/article" className="text-fg no-underline hover:text-indigo">
                  {ARTICLE.title}
                </Link>
              </h3>
              <p className="mb-6 text-[14.5px] leading-[1.6] text-fg-2">{ARTICLE.dek}</p>

              <dl className="mb-6 flex flex-wrap gap-x-8 gap-y-4 border-y border-border py-4">
                {METRICS.map((m) => (
                  <div key={m.label}>
                    <dd className="text-[19px] font-bold leading-none tracking-tightest text-fg">
                      {m.value}
                    </dd>
                    <dt className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-fg-3">
                      {m.label}
                    </dt>
                  </div>
                ))}
              </dl>

              <figure className="mb-6 border-l-2 border-indigo pl-4">
                <blockquote className="text-[14.5px] font-medium leading-[1.5] tracking-[-0.01em] text-fg">
                  &ldquo;{ENDORSEMENT.pullQuote}&rdquo;
                </blockquote>
                <figcaption className="mt-1.5 text-[12.5px] leading-[1.45] text-fg-3">
                  {ENDORSEMENT.name} — {ENDORSEMENT.role}, {ENDORSEMENT.org}; co-author of the x402
                  whitepaper
                </figcaption>
              </figure>

              <div className="mb-4 flex flex-wrap gap-2.5">
                <Button variant="primary" size="md" href="/article">
                  Read the article →
                </Button>
                <Button variant="secondary" size="md" href="/article#comments">
                  Selected comments
                </Button>
              </div>
              <div className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-fg-4">
                Metrics snapshot · {SNAPSHOT_DATE}
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
