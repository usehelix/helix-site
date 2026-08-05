import type { Comment } from '@/lib/article'

const tagStyles: Record<NonNullable<Comment['tag']>, string> = {
  Question: 'border-indigo/15 bg-indigo-soft text-indigo',
  Critique: 'border-signal-amber/25 bg-[#fffbeb] text-[#b45309]',
  Practitioner: 'border-border-2 bg-bg-muted text-fg-2',
  Signal: 'border-border-2 bg-bg-muted text-fg-3',
}

/* Deterministic tint per handle so avatars stay stable between renders. */
const tints = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6']

function tintFor(handle: string) {
  let sum = 0
  for (let i = 0; i < handle.length; i += 1) sum += handle.charCodeAt(i)
  return tints[sum % tints.length]
}

function initial(name: string) {
  return Array.from(name)[0]?.toUpperCase() ?? '?'
}

function CommentCard({ c }: { c: Comment }) {
  return (
    <figure className="mb-4 break-inside-avoid rounded-[12px] border border-border bg-bg p-5">
      <div className="mb-3 flex items-center gap-2.5">
        <span
          aria-hidden
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold text-white"
          style={{ backgroundColor: tintFor(c.handle) }}
        >
          {initial(c.name)}
        </span>
        <div className="min-w-0">
          <div className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-fg">
            {c.name}
          </div>
          <div className="truncate font-mono text-[11.5px] text-fg-3">{c.handle}</div>
        </div>
        {c.tag ? (
          <span
            className={`ml-auto shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] ${tagStyles[c.tag]}`}
          >
            {c.tag}
          </span>
        ) : null}
      </div>

      <blockquote className="whitespace-pre-line text-[14px] leading-[1.6] text-fg-2">
        {c.text}
      </blockquote>

      {c.excerpt ? (
        <div className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.06em] text-fg-4">
          Excerpt
        </div>
      ) : null}

      {c.reply ? (
        <div className="mt-4 border-l-2 border-indigo/25 pl-3.5">
          <div className="mb-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-indigo">
            Helix replied
          </div>
          <p className="text-[13.5px] leading-[1.6] text-fg-2">{c.reply}</p>
        </div>
      ) : null}

      {typeof c.likes === 'number' ? (
        <figcaption className="mt-4 font-mono text-[11px] text-fg-4">
          {c.likes} {c.likes === 1 ? 'like' : 'likes'}
        </figcaption>
      ) : null}
    </figure>
  )
}

export function CommentWall({ comments }: { comments: Comment[] }) {
  return (
    <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
      {comments.map((c) => (
        <CommentCard key={c.handle + c.text.slice(0, 24)} c={c} />
      ))}
    </div>
  )
}
