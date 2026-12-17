import {
  Activity,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Inbox,
  LayoutGrid,
  MessageSquare,
  Play,
  Plus,
  Search,
  Settings,
  Smile,
  Ticket,
  Users,
  Workflow,
} from 'lucide-react';

/**
 * System 1: Operations & Automation Dashboard (present system)
 */
export function OperationsDashboardMockup() {
  return (
    <div className="grid h-full w-full grid-cols-1 overflow-hidden bg-[#fbfcfe] text-left md:grid-cols-12">
      {/* Left Sidebar */}
      <aside className="hidden border-r border-slate-200/80 bg-white p-5 md:col-span-3 md:flex md:flex-col md:justify-between">
        <div>
          <div className="flex items-center px-2">
            <img
              src="/logo.png?v=2"
              alt="ASPORD"
              className="h-6 w-auto object-contain"
            />
          </div>

          <p className="mt-6 px-2 font-mono text-[9px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
            Workspace
          </p>
          <ul className="mt-2 space-y-1 text-xs font-medium text-slate-600">
            <li className="flex items-center gap-2.5 rounded-xl px-2.5 py-2">
              <LayoutGrid className="h-3.5 w-3.5 text-slate-400" />
              <span>Overview</span>
            </li>
            <li className="flex items-center justify-between rounded-xl bg-blue-50 px-2.5 py-2 text-[#1d63f5]">
              <span className="flex items-center gap-2.5">
                <Inbox className="h-3.5 w-3.5" />
                <span>Inbox</span>
              </span>
              <span className="rounded-full bg-[#1d63f5] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                12
              </span>
            </li>
            <li className="flex items-center justify-between rounded-xl px-2.5 py-2">
              <span className="flex items-center gap-2.5">
                <Ticket className="h-3.5 w-3.5 text-slate-400" />
                <span>Tasks</span>
              </span>
              <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500">
                5
              </span>
            </li>
            <li className="flex items-center gap-2.5 rounded-xl px-2.5 py-2">
              <BarChart3 className="h-3.5 w-3.5 text-slate-400" />
              <span>Analytics</span>
            </li>
            <li className="flex items-center gap-2.5 rounded-xl px-2.5 py-2">
              <Workflow className="h-3.5 w-3.5 text-slate-400" />
              <span>Automations</span>
            </li>
            <li className="flex items-center gap-2.5 rounded-xl px-2.5 py-2">
              <Users className="h-3.5 w-3.5 text-slate-400" />
              <span>Contacts</span>
            </li>
          </ul>

          <p className="mt-5 px-2 font-mono text-[9px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
            General
          </p>
          <ul className="mt-2 space-y-1 text-xs font-medium text-slate-600">
            <li className="flex items-center gap-2.5 rounded-xl px-2.5 py-2">
              <BookOpen className="h-3.5 w-3.5 text-slate-400" />
              <span>Knowledge base</span>
            </li>
            <li className="flex items-center gap-2.5 rounded-xl px-2.5 py-2">
              <Settings className="h-3.5 w-3.5 text-slate-400" />
              <span>Settings</span>
            </li>
          </ul>
        </div>
      </aside>

      {/* Right Main Dashboard Panel */}
      <div className="p-5 sm:p-6 md:col-span-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-[family-name:var(--font-display)] text-base font-semibold text-[#0f172a] sm:text-lg">
              Good morning, Team
            </p>
            <p className="text-[11px] text-slate-500">
              Here&apos;s what&apos;s happening across your workspace today.
            </p>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-[11px] text-slate-400">
              <Search className="h-3 w-3" />
              <span>Search...</span>
            </span>
            <span className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-medium text-slate-600">
              <Calendar className="h-3 w-3 text-slate-400" />
              <span>Last 7 days</span>
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500">
              <Bell className="h-3.5 w-3.5" />
            </span>
            <span className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#1d63f5] px-3 text-[11px] font-medium text-white shadow-xs">
              <Plus className="h-3 w-3" />
              <span>New flow</span>
            </span>
          </div>
        </div>

        {/* 4 KPI Stat Cards */}
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <MessageSquare className="h-3.5 w-3.5" />
              </span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
                ↗ 12%
              </span>
            </div>
            <p className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-[#0f172a]">
              1,284
            </p>
            <p className="text-[10px] text-slate-500">Tasks automated</p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <Clock className="h-3.5 w-3.5" />
              </span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
                ↗ 18%
              </span>
            </div>
            <p className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-[#0f172a]">
              42s
            </p>
            <p className="text-[10px] text-slate-500">Avg first response</p>
          </div>

          <div className="rounded-2xl border border-lime-200/80 bg-gradient-to-br from-lime-50/70 to-white p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-lime-300 text-slate-900">
                <Smile className="h-3.5 w-3.5" />
              </span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
                ↗ 3%
              </span>
            </div>
            <p className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-[#0f172a]">
              4.9<span className="text-xs font-normal text-slate-400">/5</span>
            </p>
            <p className="text-[10px] text-slate-500">Client satisfaction</p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.03)]">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <CheckCircle2 className="h-3.5 w-3.5" />
              </span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
                ↗ 5%
              </span>
            </div>
            <p className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold text-[#0f172a]">
              94%
            </p>
            <p className="text-[10px] text-slate-500">Auto-resolution</p>
          </div>
        </div>

        {/* Bottom Charts Row */}
        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 lg:col-span-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-[#0f172a]">
                  Automation volume
                </p>
                <p className="text-[10px] text-slate-400">
                  Handled across all channels
                </p>
              </div>
              <div className="flex items-center gap-3 text-[10px] text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#1d63f5]" />
                  Total
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-lime-500" />
                  AI resolved
                </span>
              </div>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0f172a]">
                8,942
              </span>
              <span className="text-[10px] font-medium text-emerald-600">
                +12% vs last week
              </span>
            </div>

            <svg
              viewBox="0 0 360 76"
              fill="none"
              className="mt-2 h-[68px] w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="dash-blue-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1d63f5" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#1d63f5" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="dash-lime-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#84cc16" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#84cc16" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 62 C 45 58, 70 40, 120 44 C 175 48, 210 22, 265 26 C 310 29, 335 16, 360 12 L 360 76 L 0 76 Z"
                fill="url(#dash-blue-fill)"
              />
              <path
                d="M0 62 C 45 58, 70 40, 120 44 C 175 48, 210 22, 265 26 C 310 29, 335 16, 360 12"
                stroke="#1d63f5"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M0 70 C 55 68, 95 56, 150 58 C 205 60, 245 42, 295 44 C 328 45, 345 36, 360 32 L 360 76 L 0 76 Z"
                fill="url(#dash-lime-fill)"
              />
              <path
                d="M0 70 C 55 68, 95 56, 150 58 C 205 60, 245 42, 295 44 C 328 45, 345 36, 360 32"
                stroke="#84cc16"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="flex flex-col items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-4 lg:col-span-4">
            <div className="w-full text-left">
              <p className="text-xs font-semibold text-[#0f172a]">Efficiency</p>
              <p className="text-[10px] text-slate-400">Across 8,942 workflows</p>
            </div>

            <div className="relative my-2 flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-[#1d63f5]/45">
              <div className="text-center">
                <p className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0f172a]">
                  78%
                </p>
                <p className="text-[9px] text-slate-500">Automated</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * System 2: Complex Workflow Automation Whiteboard (n8n AI Agent orchestration canvas)
 */
export function WorkflowWhiteboardMockup() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#fafbfd] text-left">
      {/* Top Canvas Toolbar */}
      <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-5 py-3">
        <div className="flex items-center gap-3">
          <img
            src="/logo.png?v=2"
            alt="ASPORD"
            className="h-5 w-auto object-contain"
          />
          <span className="h-4 w-px bg-slate-200" />
          <div>
            <p className="font-[family-name:var(--font-display)] text-xs font-semibold text-[#0f172a] sm:text-sm">
              AI Support &amp; Tools Agent Workflow
            </p>
            <p className="text-[10px] text-slate-400">
              9 connected nodes · Active · Last run 8s ago
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Active
          </span>
          <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[10px] text-slate-500">
            100%
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#1d63f5] px-3 py-1.5 text-[11px] font-medium text-white shadow-xs">
            <Play className="h-3 w-3 fill-current" />
            <span>Test workflow</span>
          </span>
        </div>
      </div>

      {/* Dotted Whiteboard Canvas */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-3 py-3 pb-44 sm:px-6 sm:pb-48"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(148, 163, 184, 0.34) 1.15px, transparent 1.15px)',
          backgroundSize: '18px 18px',
        }}
      >
        <svg
          viewBox="48 18 870 350"
          fill="none"
          shapeRendering="geometricPrecision"
          textRendering="geometricPrecision"
          className="h-full w-full max-w-[960px] select-none"
          style={{ fontFamily: 'var(--font-sans)' }}
          aria-label="AI Agent Workflow Automation Canvas"
        >
          <defs>
            <marker
              id="n8n-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#64748b" />
            </marker>
          </defs>

          {/* ==================== CONNECTORS ==================== */}
          {/* 1. Trigger -> AI Agent */}
          <path
            d="M 162 146 L 325 146"
            stroke="#7c8496"
            strokeWidth="1.8"
            markerEnd="url(#n8n-arrow)"
          />
          <circle r="3" fill="#1d63f5">
            <animateMotion
              dur="2.2s"
              repeatCount="indefinite"
              path="M 162 146 L 325 146"
            />
          </circle>

          {/* 2. AI Agent -> If */}
          <path
            d="M 526 146 L 598 146"
            stroke="#7c8496"
            strokeWidth="1.8"
            markerEnd="url(#n8n-arrow)"
          />
          <circle r="3" fill="#1d63f5">
            <animateMotion
              dur="1.8s"
              begin="0.5s"
              repeatCount="indefinite"
              path="M 526 146 L 598 146"
            />
          </circle>

          {/* 3. If (true) -> Success Slack */}
          <path
            d="M 678 134 C 718 134, 718 68, 774 68"
            stroke="#7c8496"
            strokeWidth="1.8"
            markerEnd="url(#n8n-arrow)"
          />
          <circle r="3" fill="#16a34a">
            <animateMotion
              dur="2.4s"
              begin="0.9s"
              repeatCount="indefinite"
              path="M 678 134 C 718 134, 718 68, 774 68"
            />
          </circle>

          {/* 4. If (false) -> Failure Slack */}
          <path
            d="M 678 158 C 718 158, 718 206, 774 206"
            stroke="#7c8496"
            strokeWidth="1.8"
            markerEnd="url(#n8n-arrow)"
          />
          <circle r="3" fill="#64748b">
            <animateMotion
              dur="2.7s"
              begin="1.3s"
              repeatCount="indefinite"
              path="M 678 158 C 718 158, 718 206, 774 206"
            />
          </circle>

          {/* 5. Sub-node dashed curved lines from AI Agent bottom diamonds */}
          {/* Chat Model -> OpenAI */}
          <path
            d="M 368 182 C 368 228, 326 232, 326 270"
            stroke="#b8bfd4"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {/* Memory -> Window Buffer Memory */}
          <path
            d="M 446 182 C 446 226, 434 232, 434 270"
            stroke="#b8bfd4"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {/* Tool -> SerpAPI */}
          <path
            d="M 488 182 C 488 228, 536 228, 536 270"
            stroke="#b8bfd4"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {/* Tool -> Call n8n Workflow Tool */}
          <path
            d="M 488 182 C 488 232, 636 210, 636 270"
            stroke="#b8bfd4"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* ==================== NODE 1: CHAT TRIGGER ==================== */}
          {/* Orange-red lightning bolt outside left */}
          <path
            d="M 73 138 L 66 148 L 71.5 148 L 69 156 L 77 145 L 71.5 145 Z"
            fill="#ff5c39"
          />
          {/* Rounded-left trigger box */}
          <path
            d="M 112 110 H 154 A 8 8 0 0 1 162 118 V 174 A 8 8 0 0 1 154 182 H 112 A 28 28 0 0 1 84 154 V 138 A 28 28 0 0 1 112 110 Z"
            fill="#ffffff"
            stroke="#64748b"
            strokeWidth="1.8"
          />
          {/* Double chat bubbles icon */}
          <g transform="translate(107, 132)" fill="#2b2f36">
            <path d="M 11 2 C 5.5 2 1 5.6 1 10 C 1 12.1 2 14 3.7 15.4 L 2.5 19 L 6.6 17.3 C 8 17.8 9.5 18 11 18 C 16.5 18 21 14.4 21 10 C 21 5.6 16.5 2 11 2 Z" />
            <path
              d="M 22.5 8.5 C 22.8 9.3 23 10.1 23 11 C 23 15.8 18.2 19.6 12.2 19.9 C 13.7 21.8 16.4 23 19.5 23 C 20.8 23 22 22.8 23.1 22.3 L 26.5 23.7 L 25.5 20.7 C 27 19.5 28 17.8 28 15.8 C 28 12.6 25.7 9.8 22.5 8.5 Z"
              opacity="0.88"
            />
          </g>
          {/* Output dot */}
          <circle cx="162" cy="146" r="5.5" fill="#7c8496" />
          <text
            x="123"
            y="202"
            textAnchor="middle"
            fill="#374151"
            fontSize="11.5"
            fontWeight="600"
          >
            When chat message
          </text>
          <text
            x="123"
            y="216"
            textAnchor="middle"
            fill="#374151"
            fontSize="11.5"
            fontWeight="600"
          >
            received
          </text>

          {/* ==================== NODE 2: AI AGENT ==================== */}
          <rect
            x="332"
            y="110"
            width="194"
            height="72"
            rx="10"
            fill="#ffffff"
            stroke="#94a3b8"
            strokeWidth="1.8"
          />
          {/* Left input bar & right output dot */}
          <rect x="329" y="139" width="5" height="14" rx="1.5" fill="#7c8496" />
          <circle cx="526" cy="146" r="5.5" fill="#7c8496" />

          {/* Robot icon */}
          <g transform="translate(362, 131)" fill="#2b2f36">
            <rect x="12" y="0" width="2.4" height="5" rx="1" />
            <circle cx="13.2" cy="1" r="2" />
            <rect x="3" y="5" width="20.4" height="17" rx="4" />
            <circle cx="9.2" cy="12.5" r="2" fill="#ffffff" />
            <circle cx="17.2" cy="12.5" r="2" fill="#ffffff" />
            <rect x="8.5" y="17.5" width="9.4" height="2" rx="1" fill="#ffffff" />
            <rect x="0" y="10" width="2.2" height="7" rx="1" />
            <rect x="24.2" y="10" width="2.2" height="7" rx="1" />
          </g>
          <text
            x="398"
            y="142"
            fill="#1f2937"
            fontSize="13"
            fontWeight="600"
          >
            AI Agent
          </text>
          <text x="398" y="157" fill="#94a3b8" fontSize="10.5">
            Tools Agent
          </text>

          {/* Bottom Indigo Diamond Ports */}
          {/* Chat Model * */}
          <rect
            x="363.5"
            y="177.5"
            width="9"
            height="9"
            rx="1.2"
            transform="rotate(45 368 182)"
            fill="#6c75c5"
          />
          <text
            x="368"
            y="201"
            textAnchor="middle"
            fill="#6c75c5"
            fontSize="9.5"
            fontWeight="500"
          >
            Chat Model <tspan fill="#ef4444">*</tspan>
          </text>

          {/* Memory */}
          <rect
            x="441.5"
            y="177.5"
            width="9"
            height="9"
            rx="1.2"
            transform="rotate(45 446 182)"
            fill="#6c75c5"
          />
          <text
            x="446"
            y="201"
            textAnchor="middle"
            fill="#6c75c5"
            fontSize="9.5"
            fontWeight="500"
          >
            Memory
          </text>

          {/* Tool + small [+] button */}
          <rect
            x="483.5"
            y="177.5"
            width="9"
            height="9"
            rx="1.2"
            transform="rotate(45 488 182)"
            fill="#6c75c5"
          />
          <text
            x="488"
            y="201"
            textAnchor="middle"
            fill="#6c75c5"
            fontSize="9.5"
            fontWeight="500"
          >
            Tool
          </text>
          <rect
            x="480"
            y="208"
            width="16"
            height="16"
            rx="3"
            fill="#ffffff"
            stroke="#6c75c5"
            strokeWidth="1.2"
          />
          <path
            d="M 488 212.5 V 219.5 M 484.5 216 H 491.5"
            stroke="#6c75c5"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* ==================== NODE 3: IF NODE ==================== */}
          <rect
            x="604"
            y="110"
            width="74"
            height="72"
            rx="9"
            fill="#ffffff"
            stroke="#64748b"
            strokeWidth="1.8"
          />
          {/* Left input bar */}
          <rect x="601" y="139" width="5" height="14" rx="1.5" fill="#7c8496" />
          {/* Green signpost icon */}
          <g transform="translate(625, 130)" fill="#168a48">
            <rect x="14.5" y="0" width="3.2" height="32" rx="1.2" />
            <path d="M 4 4 H 25 L 29 8 L 25 12 H 4 Z" />
            <path d="M 28 15 H 7 L 3 19 L 7 23 H 28 Z" />
          </g>
          {/* Output dots + true/false labels */}
          <circle cx="678" cy="134" r="5.5" fill="#7c8496" />
          <text x="690" y="137" fill="#64748b" fontSize="9.5" fontWeight="500">
            true
          </text>
          <circle cx="678" cy="158" r="5.5" fill="#7c8496" />
          <text x="690" y="161" fill="#64748b" fontSize="9.5" fontWeight="500">
            false
          </text>
          <text
            x="641"
            y="201"
            textAnchor="middle"
            fill="#374151"
            fontSize="12"
            fontWeight="600"
          >
            If
          </text>

          {/* ==================== NODE 4: SUCCESS (SLACK) ==================== */}
          <rect
            x="780"
            y="32"
            width="74"
            height="72"
            rx="9"
            fill="#ffffff"
            stroke="#64748b"
            strokeWidth="1.8"
          />
          <rect x="777" y="61" width="5" height="14" rx="1.5" fill="#7c8496" />
          {/* Slack 4-color logo */}
          <g transform="translate(803, 54)">
            <rect x="0" y="10" width="11" height="4.5" rx="2.25" fill="#e01e5a" />
            <circle cx="8.75" cy="18.25" r="2.25" fill="#e01e5a" />
            <rect x="10" y="0" width="4.5" height="11" rx="2.25" fill="#36c5f0" />
            <circle cx="5.75" cy="8.75" r="2.25" fill="#36c5f0" />
            <rect x="16" y="10" width="11" height="4.5" rx="2.25" fill="#2eb67d" />
            <circle cx="18.25" cy="5.75" r="2.25" fill="#2eb67d" />
            <rect x="13" y="16" width="4.5" height="11" rx="2.25" fill="#ecb22e" />
            <circle cx="21.25" cy="18.25" r="2.25" fill="#ecb22e" />
          </g>
          {/* Output dot + [+] */}
          <circle cx="854" cy="68" r="5.5" fill="#7c8496" />
          <line x1="860" y1="68" x2="884" y2="68" stroke="#cbd5e1" strokeWidth="1.6" />
          <rect
            x="884"
            y="60"
            width="16"
            height="16"
            rx="3"
            fill="#ffffff"
            stroke="#94a3b8"
            strokeWidth="1.3"
          />
          <path
            d="M 892 64.5 V 71.5 M 888.5 68 H 895.5"
            stroke="#64748b"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <text
            x="817"
            y="122"
            textAnchor="middle"
            fill="#374151"
            fontSize="12"
            fontWeight="600"
          >
            Success
          </text>
          <text
            x="817"
            y="135"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="9.5"
          >
            Send message
          </text>

          {/* ==================== NODE 5: FAILURE (SLACK) ==================== */}
          {/* Subtle outer halo ring */}
          <rect
            x="774"
            y="164"
            width="86"
            height="84"
            rx="13"
            fill="#e2e8f0"
            fillOpacity="0.55"
          />
          <rect
            x="780"
            y="170"
            width="74"
            height="72"
            rx="9"
            fill="#ffffff"
            stroke="#7c8496"
            strokeWidth="1.6"
          />
          <rect x="777" y="199" width="5" height="14" rx="1.5" fill="#7c8496" />
          {/* Slack 4-color logo */}
          <g transform="translate(803, 192)">
            <rect x="0" y="10" width="11" height="4.5" rx="2.25" fill="#e01e5a" />
            <circle cx="8.75" cy="18.25" r="2.25" fill="#e01e5a" />
            <rect x="10" y="0" width="4.5" height="11" rx="2.25" fill="#36c5f0" />
            <circle cx="5.75" cy="8.75" r="2.25" fill="#36c5f0" />
            <rect x="16" y="10" width="11" height="4.5" rx="2.25" fill="#2eb67d" />
            <circle cx="18.25" cy="5.75" r="2.25" fill="#2eb67d" />
            <rect x="13" y="16" width="4.5" height="11" rx="2.25" fill="#ecb22e" />
            <circle cx="21.25" cy="18.25" r="2.25" fill="#ecb22e" />
          </g>
          {/* Output dot + [+] */}
          <circle cx="854" cy="206" r="5.5" fill="#7c8496" />
          <line x1="860" y1="206" x2="884" y2="206" stroke="#cbd5e1" strokeWidth="1.6" />
          <rect
            x="884"
            y="198"
            width="16"
            height="16"
            rx="3"
            fill="#ffffff"
            stroke="#94a3b8"
            strokeWidth="1.3"
          />
          <path
            d="M 892 202.5 V 209.5 M 888.5 206 H 895.5"
            stroke="#64748b"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <text
            x="817"
            y="262"
            textAnchor="middle"
            fill="#374151"
            fontSize="12"
            fontWeight="600"
          >
            Failure
          </text>
          <text
            x="817"
            y="275"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="9.5"
          >
            Send message
          </text>

          {/* ==================== BOTTOM SUB-NODES ==================== */}
          {/* Sub-node 1: OpenAI Chat Model */}
          <circle
            cx="326"
            cy="298"
            r="28"
            fill="#f2f3f8"
            stroke="#aeb6cc"
            strokeWidth="1.5"
          />
          <rect
            x="322"
            y="266"
            width="8"
            height="8"
            rx="1"
            transform="rotate(45 326 270)"
            fill="#6c75c5"
          />
          {/* OpenAI rosette icon */}
          <g
            transform="translate(326, 298)"
            stroke="#4b5563"
            strokeWidth="1.4"
            fill="none"
          >
            <circle cx="0" cy="-5" r="5.5" />
            <circle cx="4.3" cy="-2.5" r="5.5" />
            <circle cx="4.3" cy="2.5" r="5.5" />
            <circle cx="0" cy="5" r="5.5" />
            <circle cx="-4.3" cy="2.5" r="5.5" />
            <circle cx="-4.3" cy="-2.5" r="5.5" />
          </g>
          <text
            x="326"
            y="342"
            textAnchor="middle"
            fill="#374151"
            fontSize="11"
            fontWeight="600"
          >
            OpenAI Chat
          </text>
          <text
            x="326"
            y="355"
            textAnchor="middle"
            fill="#374151"
            fontSize="11"
            fontWeight="600"
          >
            Model
          </text>

          {/* Sub-node 2: Window Buffer Memory */}
          <circle
            cx="434"
            cy="298"
            r="28"
            fill="#f2f3f8"
            stroke="#aeb6cc"
            strokeWidth="1.5"
          />
          <rect
            x="430"
            y="266"
            width="8"
            height="8"
            rx="1"
            transform="rotate(45 434 270)"
            fill="#6c75c5"
          />
          {/* Database cylinder stack icon */}
          <g transform="translate(423, 287)" fill="#64748b">
            <ellipse cx="11" cy="3.5" rx="9" ry="3.2" />
            <path d="M 2 7.5 C 2 9.4 6 10.8 11 10.8 C 16 10.8 20 9.4 20 7.5 V 11.2 C 20 13.1 16 14.5 11 14.5 C 6 14.5 2 13.1 2 11.2 Z" />
            <path d="M 2 14.5 C 2 16.4 6 17.8 11 17.8 C 16 17.8 20 16.4 20 14.5 V 18.2 C 20 20.1 16 21.5 11 21.5 C 6 21.5 2 20.1 2 18.2 Z" />
          </g>
          <text
            x="434"
            y="342"
            textAnchor="middle"
            fill="#374151"
            fontSize="11"
            fontWeight="600"
          >
            Window Buffer
          </text>
          <text
            x="434"
            y="355"
            textAnchor="middle"
            fill="#374151"
            fontSize="11"
            fontWeight="600"
          >
            Memory
          </text>

          {/* Sub-node 3: SerpAPI */}
          <circle
            cx="536"
            cy="298"
            r="28"
            fill="#f2f3f8"
            stroke="#aeb6cc"
            strokeWidth="1.5"
          />
          <rect
            x="532"
            y="266"
            width="8"
            height="8"
            rx="1"
            transform="rotate(45 536 270)"
            fill="#6c75c5"
          />
          <text
            x="536"
            y="301"
            textAnchor="middle"
            fill="#475569"
            fontSize="9.5"
            fontWeight="700"
          >
            SerpApi
          </text>
          <text
            x="536"
            y="342"
            textAnchor="middle"
            fill="#374151"
            fontSize="11"
            fontWeight="600"
          >
            SerpAPI
          </text>

          {/* Sub-node 4: Call n8n Workflow Tool */}
          <circle
            cx="636"
            cy="298"
            r="28"
            fill="#f2f3f8"
            stroke="#aeb6cc"
            strokeWidth="1.5"
          />
          <rect
            x="632"
            y="266"
            width="8"
            height="8"
            rx="1"
            transform="rotate(45 636 270)"
            fill="#6c75c5"
          />
          {/* Sub-workflow hierarchy icon */}
          <g
            transform="translate(624, 287)"
            stroke="#4b5563"
            strokeWidth="1.7"
            fill="none"
          >
            <rect x="8.5" y="1" width="7" height="5.5" rx="1.2" />
            <rect x="1.5" y="14.5" width="7" height="5.5" rx="1.2" />
            <rect x="15.5" y="14.5" width="7" height="5.5" rx="1.2" />
            <path d="M 12 6.5 V 10.5 M 5 14.5 V 10.5 H 19 V 14.5" />
          </g>
          <text
            x="636"
            y="342"
            textAnchor="middle"
            fill="#374151"
            fontSize="11"
            fontWeight="600"
          >
            Call n8n
          </text>
          <text
            x="636"
            y="355"
            textAnchor="middle"
            fill="#374151"
            fontSize="11"
            fontWeight="600"
          >
            Workflow Tool
          </text>
        </svg>
      </div>
    </div>
  );
}

/**
 * System 3: Custom CRM, Billing & Automated Pipeline System
 */
export function PipelineCrmMockup() {
  const columns = [
    {
      stage: 'New Enquiries',
      count: 6,
      dot: 'bg-sky-500',
      deals: [
        {
          client: 'Northstar Retail',
          amount: '$4,800',
          tag: 'Auto-replied 14s',
          tagStyle: 'bg-blue-50 text-[#1d63f5]',
        },
        {
          client: 'Harbor Clinic',
          amount: '$3,250',
          tag: 'Calendar link sent',
          tagStyle: 'bg-slate-100 text-slate-600',
        },
      ],
    },
    {
      stage: 'Auto-Qualified',
      count: 4,
      dot: 'bg-indigo-500',
      deals: [
        {
          client: 'Apex Logistics',
          amount: '$11,400',
          tag: 'Proposal generated',
          tagStyle: 'bg-indigo-50 text-indigo-600',
        },
        {
          client: 'Summit Studio',
          amount: '$6,100',
          tag: 'Follow-up queued',
          tagStyle: 'bg-amber-50 text-amber-700',
        },
      ],
    },
    {
      stage: 'Closed & Synced',
      count: 9,
      dot: 'bg-emerald-500',
      deals: [
        {
          client: 'Redwood Supply Co',
          amount: '$14,900',
          tag: 'Invoice paid · ERP synced',
          tagStyle: 'bg-emerald-50 text-emerald-700',
        },
        {
          client: 'Meridian Dental',
          amount: '$5,600',
          tag: 'Onboarding triggered',
          tagStyle: 'bg-emerald-50 text-emerald-700',
        },
      ],
    },
  ];

  return (
    <div className="grid h-full w-full grid-cols-1 overflow-hidden bg-[#fbfcfe] text-left md:grid-cols-12">
      {/* Compact Left Rail */}
      <aside className="hidden border-r border-slate-200/80 bg-white p-5 pb-48 md:col-span-3 md:flex md:flex-col md:justify-between">
        <div>
          <div className="flex items-center px-2">
            <img
              src="/logo.png?v=2"
              alt="ASPORD"
              className="h-6 w-auto object-contain"
            />
          </div>

          <p className="mt-6 px-2 font-mono text-[9px] font-semibold tracking-[0.12em] text-slate-400 uppercase">
            Revenue Ops
          </p>
          <ul className="mt-2 space-y-1 text-xs font-medium text-slate-600">
            <li className="flex items-center justify-between rounded-xl bg-blue-50 px-2.5 py-2 text-[#1d63f5]">
              <span className="flex items-center gap-2.5">
                <Activity className="h-3.5 w-3.5" />
                <span>Pipeline</span>
              </span>
              <span className="rounded-full bg-[#1d63f5] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                19
              </span>
            </li>
            <li className="flex items-center gap-2.5 rounded-xl px-2.5 py-2">
              <CreditCard className="h-3.5 w-3.5 text-slate-400" />
              <span>Invoices</span>
            </li>
            <li className="flex items-center gap-2.5 rounded-xl px-2.5 py-2">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              <span>Bookings</span>
            </li>
            <li className="flex items-center gap-2.5 rounded-xl px-2.5 py-2">
              <Users className="h-3.5 w-3.5 text-slate-400" />
              <span>Accounts</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-3">
          <p className="text-[10px] font-semibold text-emerald-800">
            Auto-sync active
          </p>
          <p className="mt-0.5 text-[10px] text-emerald-700/80">
            Stripe, Gmail &amp; Sheets updated 4s ago
          </p>
        </div>
      </aside>

      {/* Main Kanban Pipeline */}
      <div className="p-5 sm:p-6 md:col-span-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-[family-name:var(--font-display)] text-base font-semibold text-[#0f172a] sm:text-lg">
              Automated Sales &amp; Billing Hub
            </p>
            <p className="text-[11px] text-slate-500">
              Leads qualify, book calls, and trigger invoices automatically.
            </p>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0f172a]">
              $46,050 <span className="font-normal text-emerald-600">active</span>
            </span>
            <span className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#1d63f5] px-3 text-[11px] font-medium text-white shadow-xs">
              <Plus className="h-3 w-3" />
              <span>New rule</span>
            </span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {columns.map((col) => (
            <div
              key={col.stage}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-semibold text-[#0f172a]">
                  <span className={`h-2 w-2 rounded-full ${col.dot}`} />
                  {col.stage}
                </span>
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500 shadow-2xs">
                  {col.count}
                </span>
              </div>

              <div className="space-y-2.5">
                {col.deals.map((deal) => (
                  <div
                    key={deal.client}
                    className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-[0_2px_6px_rgba(15,23,42,0.03)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-semibold text-[#0f172a]">
                        {deal.client}
                      </p>
                      <span className="font-mono text-[11px] font-semibold text-slate-700">
                        {deal.amount}
                      </span>
                    </div>
                    <span
                      className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold ${deal.tagStyle}`}
                    >
                      {deal.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
