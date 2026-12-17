import { motion } from 'framer-motion';
import { Check, Cpu, Layers, Workflow } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Audit',
    detail: 'We map every manual task, handoff, and bottleneck across your tools.',
  },
  {
    step: '02',
    title: 'Build & Connect',
    detail: 'We engineer custom software and wire your apps into one automated pipeline.',
  },
  {
    step: '03',
    title: 'Run on Autopilot',
    detail: 'Your workflows execute reliably 24/7 with full visibility and zero busywork.',
  },
] as const;

export function SolutionSection() {
  return (
    <section
      id="solution"
      aria-label="Our Solution"
      className="relative w-full overflow-x-clip bg-[var(--color-surface)] pt-4 pb-20 sm:pt-6 sm:pb-28 lg:pt-8 lg:pb-32"
    >
      <div className="mx-auto w-full max-w-[1480px] px-6 sm:px-8 lg:px-10">
        {/* 3-Card Bento Solution Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 1: Custom Software */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
            className="group flex flex-col justify-between rounded-3xl border border-black/8 bg-white p-7 shadow-[0_10px_34px_rgba(15,15,15,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#60a5fa]/50 hover:shadow-[0_20px_48px_rgba(20,53,106,0.08)] sm:p-8"
          >
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#14356a]/8 text-[var(--color-brand)]">
                <Layers className="h-5 w-5" />
              </span>
              <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[#0f0f0f] sm:text-2xl">
                Custom Software &amp; Portals
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#737373]">
                Tailored internal tools, client dashboards, and scalable web
                apps designed to replace scattered spreadsheets and manual
                trackers.
              </p>
            </div>

            {/* Minimal UI Preview */}
            <div className="mt-8 rounded-2xl border border-black/6 bg-[#f7f8fa] p-4">
              <div className="flex flex-col gap-2.5">
                {[
                  { label: 'Client Onboarding Portal', status: 'Live' },
                  { label: 'Automated Billing Ledger', status: 'Synced' },
                  { label: 'Real-Time Ops Dashboard', status: 'Active' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-xs shadow-[0_1px_4px_rgba(0,0,0,0.03)]"
                  >
                    <span className="font-[family-name:var(--font-display)] font-medium text-[#0f0f0f]">
                      {row.label}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563eb]/10 px-2.5 py-0.5 font-[family-name:var(--font-display)] text-[11px] font-medium text-[var(--color-accent)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>

          {/* Card 2: End-to-End Workflow Automation */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
            className="group flex flex-col justify-between rounded-3xl border border-black/8 bg-white p-7 shadow-[0_10px_34px_rgba(15,15,15,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#60a5fa]/50 hover:shadow-[0_20px_48px_rgba(20,53,106,0.08)] sm:p-8"
          >
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563eb]/10 text-[var(--color-accent)]">
                <Workflow className="h-5 w-5" />
              </span>
              <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[#0f0f0f] sm:text-2xl">
                End-to-End Automation
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#737373]">
                Connect Gmail, Calendar, Sheets, Slack, and your CRM so data
                moves instantly, approvals route themselves, and nothing gets
                missed.
              </p>
            </div>

            {/* Minimal Pipeline Preview */}
            <div className="mt-8 rounded-2xl border border-black/6 bg-[#f7f8fa] p-4">
              <div className="flex flex-col gap-2">
                {[
                  { step: 'Trigger', text: 'New lead arrives in Gmail' },
                  { step: 'Sync', text: 'Row logged & calendar slot sent' },
                  { step: 'Notify', text: 'Team alerted in Slack instantly' },
                ].map((item, idx) => (
                  <div key={item.step} className="flex items-center gap-3 rounded-xl bg-white px-3.5 py-2.5 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand)] text-[10px] font-semibold text-white">
                      {idx === 2 ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-[family-name:var(--font-display)] text-xs font-medium text-[#0f0f0f]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>

          {/* Card 3: AI & Intelligent Routing */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.22, ease: EASE }}
            className="group flex flex-col justify-between rounded-3xl border border-black/8 bg-white p-7 shadow-[0_10px_34px_rgba(15,15,15,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#60a5fa]/50 hover:shadow-[0_20px_48px_rgba(20,53,106,0.08)] sm:p-8"
          >
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#14356a]/8 text-[var(--color-brand)]">
                <Cpu className="h-5 w-5" />
              </span>
              <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[#0f0f0f] sm:text-2xl">
                AI Agents &amp; Smart Triage
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#737373]">
                Automate repetitive inbox replies, invoice parsing, follow-ups,
                and reporting with reliable AI workflows that run round the
                clock.
              </p>
            </div>

            {/* Minimal AI Output Preview */}
            <div className="mt-8 rounded-2xl border border-black/6 bg-[#f7f8fa] p-4">
              <div className="rounded-xl bg-white p-3.5 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-[family-name:var(--font-display)] font-semibold text-[var(--color-brand)]">
                    ASPORD Engine
                  </span>
                  <span className="text-[#737373]">Completed · 0.4s</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#525252]">
                  Extracted 14 invoice fields, verified totals against ledger,
                  and scheduled client confirmation.
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="rounded-full bg-[#14356a]/8 px-2.5 py-0.5 text-[10px] font-medium text-[var(--color-brand)]">
                    Zero manual entry
                  </span>
                  <span className="rounded-full bg-[#2563eb]/10 px-2.5 py-0.5 text-[10px] font-medium text-[var(--color-accent)]">
                    100% synced
                  </span>
                </div>
              </div>
            </div>
          </motion.article>
        </div>

        {/* Clean 3-Step Delivery Process Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="mt-16 grid grid-cols-1 gap-8 border-t border-black/10 pt-12 md:grid-cols-3"
        >
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="flex flex-col gap-2">
              <span className="font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.08em] text-[var(--color-accent)]">
                {item.step}
              </span>
              <h4 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.02em] text-[#0f0f0f]">
                {item.title}
              </h4>
              <p className="max-w-sm text-sm leading-relaxed text-[#737373]">
                {item.detail}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-14 flex justify-center">
          <a
            href="#build"
            className="inline-flex h-[50px] items-center justify-center rounded-full bg-[var(--color-brand)] px-8 font-[family-name:var(--font-display)] text-sm font-medium tracking-[-0.01em] text-white transition-all duration-150 hover:bg-[var(--color-brand-hover)] active:scale-[0.98]"
          >
            Automate Your Workflow
          </a>
        </div>
      </div>
    </section>
  );
}
