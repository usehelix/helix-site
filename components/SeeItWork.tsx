'use client'

import { useState } from 'react'

/*
  Helix · "See it work" — interactive product demo, ported from the drop-in
  reference (helix-see-it-work-demo.html) into the site's React/Next stack.

  Porting notes (same pattern as the Kids Lab pages):
  - Client component; styles scoped under #see-it-work so nothing leaks.
  - Fonts defer to the site's next/font vars (--font-inter / --font-mono); the
    external Google Fonts <link> is dropped.
  - The 3-step flow is a small React state machine; async sequences use setState.
  - Honest by design: labeled on-page as a simulation replaying a real repair
    pattern. No inputs, no forms, nothing transmitted.
  - Reduced motion collapses every delay to 0 so the full flow still reveals all
    content; CSS disables animations/transitions.
  - The "done" rail color is darkened vs. the reference so it clears WCAG AA.
*/

const SEE_IT_WORK_CSS = `
#see-it-work {
  --indigo: #4f46e5; --indigo-deep: #3730a3; --indigo-light: #eef2ff;
  --sun: #f59e0b; --sun-light: #fef3c7;
  --mint: #10b981; --mint-light: #d1fae5;
  --gray-900: #111827; --gray-700: #374151; --gray-600: #4b5563;
  --gray-200: #e5e7eb; --gray-100: #f3f4f6; --gray-50: #f9fafb;
  --mono: var(--font-mono), 'JetBrains Mono', monospace;
  font-family: var(--font-inter), 'Inter', sans-serif;
  color: var(--gray-900); background: #fff; line-height: 1.6;
}
#see-it-work *, #see-it-work *::before, #see-it-work *::after { margin: 0; padding: 0; box-sizing: border-box; }
#see-it-work button { font-family: var(--font-inter), 'Inter', sans-serif; }
#see-it-work .wrap { max-width: 880px; margin: 0 auto; padding: 0 20px; }
@media (prefers-reduced-motion: reduce) {
  #see-it-work *, #see-it-work *::before, #see-it-work *::after { animation: none !important; transition: none !important; }
}

#see-it-work .top { padding: 72px 0 36px; text-align: center; }
#see-it-work .top .tag {
  font-family: var(--mono); font-size: 11px; font-weight: 600; letter-spacing: .14em;
  text-transform: uppercase; color: var(--indigo); background: var(--indigo-light);
  padding: 7px 14px; border-radius: 999px; display: inline-block; margin-bottom: 20px;
}
#see-it-work .top h1 { font-size: clamp(30px, 4.5vw, 46px); font-weight: 900; letter-spacing: -.03em; line-height: 1.12; }
#see-it-work .top h1 em { font-style: normal; color: var(--indigo); }
#see-it-work .top p { font-size: 17px; color: var(--gray-600); max-width: 540px; margin: 14px auto 0; }
#see-it-work .sim-note {
  font-family: var(--mono); font-size: 11px; color: var(--gray-600);
  background: var(--gray-50); border: 1px solid var(--gray-200); border-radius: 8px;
  display: inline-block; padding: 6px 12px; margin-top: 18px;
}

/* step rail */
#see-it-work .rail { display: flex; gap: 8px; justify-content: center; margin: 34px 0 26px; flex-wrap: wrap; }
#see-it-work .rail .s {
  font-family: var(--mono); font-size: 12px; font-weight: 600; letter-spacing: .04em;
  padding: 9px 16px; border-radius: 999px; border: 1.5px solid var(--gray-200);
  color: var(--gray-600); background: #fff; transition: all .2s;
}
#see-it-work .rail .s.active { background: var(--indigo); border-color: var(--indigo); color: #fff; }
#see-it-work .rail .s.done { border-color: #047857; color: #047857; }
#see-it-work .rail .s.done::before { content: '✓ '; }

/* stage */
#see-it-work .stage { border: 1px solid var(--gray-200); border-radius: 20px; overflow: hidden; margin-bottom: 20px; }
#see-it-work .stage-head { background: var(--gray-50); border-bottom: 1px solid var(--gray-200); padding: 13px 22px; display: flex; justify-content: space-between; font-family: var(--mono); font-size: 12px; color: var(--gray-700); }
#see-it-work .stage-head b { color: var(--indigo); font-weight: 600; }
#see-it-work .stage-body { padding: 32px 26px; min-height: 380px; }

/* payment card */
#see-it-work .pay-card {
  max-width: 420px; margin: 0 auto; border: 1.5px solid var(--gray-200); border-radius: 16px;
  padding: 22px 24px; background: #fff; transition: border-color .3s;
}
#see-it-work .pay-card.fail { border-color: var(--sun); }
#see-it-work .pay-card.ok { border-color: var(--mint); }
#see-it-work .pay-row { display: flex; justify-content: space-between; font-size: 14px; padding: 7px 0; color: var(--gray-700); }
#see-it-work .pay-row b { color: var(--gray-900); font-weight: 600; }
#see-it-work .pay-row + .pay-row { border-top: 1px dashed var(--gray-100); }
#see-it-work .pay-status {
  margin-top: 14px; border-radius: 10px; padding: 11px 14px; font-size: 13.5px; font-weight: 600;
  display: flex; align-items: center; gap: 8px;
}
#see-it-work .pay-status.pending { background: var(--indigo-light); color: var(--indigo-deep); }
#see-it-work .pay-status.fail { background: var(--sun-light); color: #92400e; }
#see-it-work .pay-status.ok { background: var(--mint-light); color: #065f46; }
#see-it-work .spinner {
  width: 14px; height: 14px; border: 2.5px solid var(--indigo); border-top-color: transparent;
  border-radius: 50%; animation: siw-spin .8s linear infinite; flex-shrink: 0;
}
@keyframes siw-spin { to { transform: rotate(360deg); } }

/* repair timeline */
#see-it-work .repair { max-width: 520px; margin: 26px auto 0; display: none; }
#see-it-work .repair.show { display: block; }
#see-it-work .repair .r-step { display: flex; gap: 14px; padding: 12px 0; opacity: .25; transition: opacity .4s; }
#see-it-work .repair .r-step.on { opacity: 1; }
#see-it-work .repair .r-dot {
  width: 30px; height: 30px; border-radius: 50%; background: var(--indigo-light);
  display: grid; place-items: center; flex-shrink: 0;
  font-family: var(--mono); font-size: 12px; font-weight: 600; color: var(--indigo);
}
#see-it-work .repair .r-step.on .r-dot { background: var(--indigo); color: #fff; }
#see-it-work .repair .r-step.good .r-dot { background: var(--mint); color: #fff; }
#see-it-work .repair h4 { font-size: 14.5px; font-weight: 700; }
#see-it-work .repair p { font-size: 13.5px; color: var(--gray-600); }

/* gene card */
#see-it-work .gene {
  max-width: 520px; margin: 24px auto 0; background: var(--gray-900); border-radius: 14px;
  padding: 18px 20px; display: none;
}
#see-it-work .gene.show { display: block; animation: siw-pop .4s ease; }
@keyframes siw-pop { from { transform: scale(.96); opacity: 0; } to { transform: scale(1); opacity: 1; } }
#see-it-work .gene .g-label { font-family: var(--mono); font-size: 10.5px; letter-spacing: .12em; color: #a5b4fc; }
#see-it-work .gene .g-rule { font-family: var(--mono); font-size: 13.5px; color: #6ee7b7; margin-top: 8px; }
#see-it-work .gene .g-meta { font-family: var(--mono); font-size: 11px; color: #9ca3af; margin-top: 10px; }

/* agents grid */
#see-it-work .agents { display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; max-width: 520px; margin: 8px auto 0; }
#see-it-work .agent {
  aspect-ratio: 1; border-radius: 20%; background: var(--gray-100); display: grid; place-items: center;
  transition: background .4s, transform .3s; position: relative;
}
#see-it-work .agent svg { width: 58%; height: 58%; }
#see-it-work .agent .af { fill: var(--gray-600); transition: fill .4s; }
#see-it-work .agent.me { outline: 2.5px solid var(--indigo); outline-offset: 3px; }
#see-it-work .agent.immune { background: var(--mint); transform: scale(1.05); }
#see-it-work .agent.immune .af { fill: #fff; }
#see-it-work .agent .badge {
  position: absolute; top: -7px; right: -7px; width: 20px; height: 20px; border-radius: 50%;
  background: var(--mint); color: #fff; font-size: 12px; display: none; place-items: center;
}
#see-it-work .agent.immune .badge { display: grid; }
#see-it-work .agents-cap { text-align: center; font-size: 14.5px; color: var(--gray-700); max-width: 500px; margin: 20px auto 0; }
#see-it-work .agents-cap strong { color: var(--gray-900); }

/* narration + controls */
#see-it-work .narr { max-width: 560px; margin: 0 auto 18px; text-align: center; font-size: 16px; color: var(--gray-700); min-height: 52px; }
#see-it-work .narr strong { color: var(--gray-900); }
#see-it-work .controls { text-align: center; padding: 6px 0 34px; }
#see-it-work .btn-primary {
  background: var(--indigo); color: #fff; border: 2px solid var(--indigo);
  font-size: 15px; font-weight: 700; padding: 14px 30px; border-radius: 12px; cursor: pointer;
  transition: background .15s, transform .1s;
}
#see-it-work .btn-primary:hover { background: var(--indigo-deep); }
#see-it-work .btn-primary:active { transform: scale(.97); }
#see-it-work .btn-primary:disabled { opacity: .4; cursor: default; }
#see-it-work .btn-ghost {
  background: #fff; color: var(--gray-700); border: 2px solid var(--gray-200);
  font-size: 14px; font-weight: 600; padding: 12px 20px; border-radius: 12px; cursor: pointer; margin-left: 10px;
}
#see-it-work .btn-ghost:hover { border-color: var(--indigo); }

/* glossary strip */
#see-it-work .gloss {
  max-width: 720px; margin: 8px auto 64px; border: 1px solid var(--gray-200); border-radius: 14px;
  padding: 16px 20px; font-size: 13px; color: var(--gray-600);
}
#see-it-work .gloss b { font-family: var(--mono); font-size: 12px; color: var(--indigo); font-weight: 600; }

#see-it-work .foot { text-align: center; font-size: 13px; color: var(--gray-600); padding-bottom: 48px; }
#see-it-work .foot a { color: var(--indigo); font-weight: 600; text-decoration: none; }

@media (max-width: 560px) {
  #see-it-work .agents { grid-template-columns: repeat(4, 1fr); }
  #see-it-work .stage-body { padding: 24px 16px; }
}
`

const NARR_START =
  'An AI assistant is about to pay an invoice for a small business — the kind of automated payment that happens millions of times a day. <strong>Press the button to send it.</strong>'

const REPAIR_STEPS = [
  { h: 'Notice the failure', p: 'Helix catches the error instantly — the payment network changed a technical requirement overnight.' },
  { h: 'Figure out why', p: 'It reads the error like a clue, and works out what the network now expects.' },
  { h: 'Build a fix & test it safely', p: 'Helix constructs a corrected payment and checks it against the rules before sending anything.' },
  { h: 'Send it — this time it works', p: 'The supplier gets paid. Total time: seconds, not a support ticket.' },
]

const AGENT_COUNT = 12

function AgentBot() {
  return (
    <>
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect className="af" x="4" y="6" width="16" height="13" rx="3.6" />
        <circle cx="9.6" cy="11.4" r="1.5" fill="#fff" />
        <circle cx="14.4" cy="11.4" r="1.5" fill="#fff" />
        <path d="M9.2 15 Q12 17 14.8 15" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      </svg>
      <span className="badge">✓</span>
    </>
  )
}

const INITIAL = {
  phase: 0,
  rail: ['active', '', ''] as string[],
  narr: NARR_START,
  status: 'IDLE',
  payClass: '',
  payStat: null as null | { cls: string; html: string },
  repairShow: false,
  rOn: [false, false, false, false],
  rGood: false,
  geneShow: false,
  agentsShow: false,
  immuneCount: 0,
  agentsCap: '',
  btnText: '▶ Send the payment',
  btnDisabled: false,
  btnShow: true,
  restartShow: false,
}

export function SeeItWork() {
  const [s, setS] = useState(INITIAL)
  const set = (patch: Partial<typeof INITIAL>) => setS((prev) => ({ ...prev, ...patch }))
  const sleep = (n: number) =>
    new Promise<void>((r) => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      setTimeout(r, reduced ? 0 : n)
    })

  async function step1() {
    set({ btnDisabled: true, status: 'SENDING', narr: 'Sending the payment through the network…', payStat: { cls: 'pending', html: '<span class="spinner"></span> Sending $1,240.00…' } })
    await sleep(1600)
    set({
      payClass: 'fail',
      payStat: { cls: 'fail', html: '⚠ PAYMENT FAILED — the network rejected it. Without Helix, this money is now in limbo and someone has to notice, diagnose, and retry by hand. Often nobody does.' },
      status: 'FAILED',
      rail: ['done', 'active', ''],
      narr: 'This is where most automated payments quietly die. <strong>Now press the button and watch Helix take over.</strong>',
      btnText: '▶ Let Helix repair it',
      btnDisabled: false,
      phase: 1,
    })
  }

  async function step2() {
    set({ btnDisabled: true, status: 'REPAIRING', narr: 'Helix repairs it in four moves — the same loop a great engineer would use, at machine speed.', repairShow: true })
    for (let i = 0; i < REPAIR_STEPS.length; i++) {
      setS((prev) => {
        const rOn = prev.rOn.slice()
        rOn[i] = true
        return { ...prev, rOn }
      })
      await sleep(1100)
    }
    set({
      rGood: true,
      payClass: 'ok',
      payStat: { cls: 'ok', html: '✓ PAID — $1,240.00 delivered to Fresh Farm Produce. Repair time: 4.2 seconds.' },
      status: 'REPAIRED',
    })
    await sleep(700)
    set({
      geneShow: true,
      rail: ['done', 'done', 'active'],
      narr: "The payment went through — but here's the important part: <strong>Helix wrote the lesson down.</strong> Press once more to see why that changes everything.",
      btnText: '▶ Show me the superpower',
      btnDisabled: false,
      phase: 2,
    })
  }

  async function step3() {
    set({ btnDisabled: true, status: 'SYNCING', agentsShow: true, agentsCap: 'Meet 12 other AI assistants — different companies, different jobs. <strong>None of them have ever seen this error.</strong>' })
    await sleep(1400)
    set({ agentsCap: 'The shared memory syncs. <strong>Watch the immunity spread…</strong>' })
    for (let j = 0; j < AGENT_COUNT; j++) {
      setS((prev) => ({ ...prev, immuneCount: j + 1 }))
      await sleep(160)
    }
    set({
      status: 'ALL IMMUNE',
      agentsCap: "<strong>All 12 are now immune to an error they never experienced.</strong> One failure, repaired once, protecting everyone — automatically. That's Helix: fix once, immune everywhere.",
      rail: ['done', 'done', 'done'],
      narr: "That's the whole product, in three clicks. Every prevented failure is someone's invoice, payout, or refund that didn't get lost.",
      btnShow: false,
      restartShow: true,
      phase: 3,
    })
  }

  const onMain = () => {
    if (s.phase === 0) step1()
    else if (s.phase === 1) step2()
    else if (s.phase === 2) step3()
  }
  const onRestart = () => setS(INITIAL)

  return (
    <div id="see-it-work">
      {/* eslint-disable-next-line react/no-danger */}
      <style dangerouslySetInnerHTML={{ __html: SEE_IT_WORK_CSS }} />

      <header className="top">
        <div className="wrap">
          <span className="tag">Interactive demo · 90 seconds · No sign-up</span>
          <h1>
            Watch a payment fail — <em>and fix itself</em>
          </h1>
          <p>
            Helix is the safety net for AI assistants that handle real transactions. Press the buttons below and
            see exactly what it does, in plain English.
          </p>
          <div className="sim-note">
            SIMULATION · replays a real repair pattern from Helix production logs · no real money moves
          </div>
        </div>
      </header>

      <main className="wrap">
        <div className="rail">
          <span className={'s ' + s.rail[0]}>STEP 1 · A PAYMENT FAILS</span>
          <span className={'s ' + s.rail[1]}>STEP 2 · HELIX REPAIRS IT</span>
          <span className={'s ' + s.rail[2]}>STEP 3 · EVERYONE IS IMMUNE</span>
        </div>

        <p className="narr" aria-live="polite" dangerouslySetInnerHTML={{ __html: s.narr }} />

        <div className="stage">
          <div className="stage-head">
            <span>HELIX MONITOR</span>
            <span>
              STATUS · <b>{s.status}</b>
            </span>
          </div>
          <div className="stage-body">
            <div className={'pay-card' + (s.payClass ? ' ' + s.payClass : '')}>
              <div className="pay-row"><span>From</span><b>Acme Café&rsquo;s AI bookkeeper</b></div>
              <div className="pay-row"><span>To</span><b>Fresh Farm Produce (supplier)</b></div>
              <div className="pay-row"><span>Amount</span><b>$1,240.00</b></div>
              <div className="pay-row"><span>Purpose</span><b>Weekly invoice #4471</b></div>
              {s.payStat && (
                <div className={'pay-status ' + s.payStat.cls} dangerouslySetInnerHTML={{ __html: s.payStat.html }} />
              )}
            </div>

            <div className={'repair' + (s.repairShow ? ' show' : '')}>
              {REPAIR_STEPS.map((step, i) => (
                <div key={i} className={'r-step' + (s.rOn[i] ? ' on' : '') + (i === 3 && s.rGood ? ' good' : '')}>
                  <div className="r-dot">{i + 1}</div>
                  <div>
                    <h4>{step.h}</h4>
                    <p>{step.p}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={'gene' + (s.geneShow ? ' show' : '')}>
              <div className="g-label">WRITTEN TO SHARED MEMORY · ONE NEW LESSON</div>
              <div className="g-rule">IF payment rejected for [new network rule] → apply corrected format first</div>
              <div className="g-meta">learned once · now protecting every connected assistant</div>
            </div>

            {s.agentsShow && (
              <div className="agents" role="img" aria-label="A team of 12 AI assistants">
                {Array.from({ length: AGENT_COUNT }, (_, i) => (
                  <div
                    key={i}
                    className={'agent' + (i === 0 ? ' me' : '') + (i < s.immuneCount ? ' immune' : '')}
                  >
                    <AgentBot />
                  </div>
                ))}
              </div>
            )}
            {s.agentsShow && (
              <p className="agents-cap" aria-live="polite" dangerouslySetInnerHTML={{ __html: s.agentsCap }} />
            )}
          </div>
        </div>

        <div className="controls">
          {s.btnShow && (
            <button className="btn-primary" onClick={onMain} disabled={s.btnDisabled}>
              {s.btnText}
            </button>
          )}
          {s.restartShow && (
            <button className="btn-ghost" onClick={onRestart}>
              ↺ Watch again
            </button>
          )}
        </div>

        <div className="gloss">
          <b>WHAT YOU JUST SAW</b> — Helix sits between AI assistants and the systems they pay through. When a
          transaction fails, Helix repairs it automatically and saves the lesson to a shared memory. One
          assistant&rsquo;s mistake becomes every assistant&rsquo;s immunity — so the same error never breaks
          anything twice. In controlled testing on 1,083 real transactions, this raised success rates from 81.9%
          to 99.9%.
        </div>
      </main>

      <p className="foot">
        Want the technical version? <a href="/">tryhelix.dev</a> · Built by Helix Labs · Backed by Alliance DAO
      </p>
    </div>
  )
}
