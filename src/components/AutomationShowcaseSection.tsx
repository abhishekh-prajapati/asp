import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Bot,
  Calendar,
  Check,
  Database,
  FileCheck2,
  FileText,
  FolderSync,
  Mail,
  MessageSquare,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Table2,
  Users,
  Video,
  Webhook,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface FlowNodeDef {
  id: string;
  title: string;
  subtitle: string;
  kind: 'trigger' | 'ai' | 'action' | 'output';
  icon:
    | 'mail'
    | 'bot'
    | 'database'
    | 'slack'
    | 'calendar'
    | 'file'
    | 'sheets'
    | 'webhook'
    | 'sparkles'
    | 'shield'
    | 'folder'
    | 'video'
    | 'users'
    | 'chart'
    | 'checkfile';
  x: number;
  y: number;
  step: number;
  metric: string;
}

interface FlowEdgeDef {
  id: string;
  from: string;
  to: string;
  step: number;
}

interface AutomationDef {
  id: string;
  index: string;
  shortTitle: string;
  shortHint: string;
  title: string;
  description: string;
  badge: string;
  nodes: FlowNodeDef[];
  edges: FlowEdgeDef[];
}

const NODE_W = 184;
const NODE_H = 68;

const AUTOMATIONS: AutomationDef[] = [
  {
    id: 'inbox-triage',
    index: '01',
    shortTitle: 'Inbox & Lead Triage',
    shortHint: '7-node AI pipeline',
    title: 'Smart Inbox & Lead Triage',
    description:
      'Every incoming inquiry is automatically read, scored by intent, enriched with company context, synced to your CRM, answered with a tailored draft, and routed to the right owner in seconds.',
    badge: 'Automated · 24/7',
    nodes: [
      {
        id: 'n1',
        title: 'Gmail Trigger',
        subtitle: 'New client inquiry',
        kind: 'trigger',
        icon: 'mail',
        x: 60,
        y: 250,
        step: 0,
        metric: 'Trigger',
      },
      {
        id: 'n2',
        title: 'AI Intent Engine',
        subtitle: 'Classify & score lead',
        kind: 'ai',
        icon: 'bot',
        x: 295,
        y: 250,
        step: 1,
        metric: '0.28s',
      },
      {
        id: 'n3',
        title: 'Enrich Company',
        subtitle: 'Pull domain & size',
        kind: 'action',
        icon: 'users',
        x: 540,
        y: 120,
        step: 2,
        metric: 'Enriched',
      },
      {
        id: 'n4',
        title: 'AI Reply Draft',
        subtitle: 'Personalized response',
        kind: 'ai',
        icon: 'sparkles',
        x: 540,
        y: 380,
        step: 2,
        metric: 'Drafted',
      },
      {
        id: 'n5',
        title: 'Sync to CRM',
        subtitle: 'Create deal & notes',
        kind: 'action',
        icon: 'database',
        x: 790,
        y: 70,
        step: 3,
        metric: 'Synced',
      },
      {
        id: 'n6',
        title: 'Slack Hot-Lead',
        subtitle: 'Ping sales channel',
        kind: 'action',
        icon: 'slack',
        x: 790,
        y: 250,
        step: 3,
        metric: 'Alerted',
      },
      {
        id: 'n7',
        title: 'Analytics Sheet',
        subtitle: 'Log conversion metrics',
        kind: 'output',
        icon: 'chart',
        x: 790,
        y: 430,
        step: 3,
        metric: 'Logged',
      },
    ],
    edges: [
      { id: 'e1', from: 'n1', to: 'n2', step: 0 },
      { id: 'e2', from: 'n2', to: 'n3', step: 1 },
      { id: 'e3', from: 'n2', to: 'n4', step: 1 },
      { id: 'e4', from: 'n3', to: 'n5', step: 2 },
      { id: 'e5', from: 'n3', to: 'n6', step: 2 },
      { id: 'e6', from: 'n4', to: 'n6', step: 2 },
      { id: 'e7', from: 'n4', to: 'n7', step: 2 },
    ],
  },
  {
    id: 'scheduling',
    index: '02',
    shortTitle: 'Auto Scheduling',
    shortHint: '7-node booking flow',
    title: 'Zero-Touch Scheduling & Reminders',
    description:
      'Eliminate endless back-and-forth emails. Booking requests automatically check team availability, lock in the calendar slot, generate a meeting link, prepare a client brief, and schedule reminders.',
    badge: 'Zero back-and-forth',
    nodes: [
      {
        id: 's1',
        title: 'Booking Webhook',
        subtitle: 'Form / email request',
        kind: 'trigger',
        icon: 'webhook',
        x: 60,
        y: 250,
        step: 0,
        metric: 'Trigger',
      },
      {
        id: 's2',
        title: 'Check Availability',
        subtitle: 'Scan team calendars',
        kind: 'action',
        icon: 'calendar',
        x: 295,
        y: 250,
        step: 1,
        metric: '0.19s',
      },
      {
        id: 's3',
        title: 'Lock Calendar Slot',
        subtitle: 'Create & invite both',
        kind: 'action',
        icon: 'calendar',
        x: 540,
        y: 120,
        step: 2,
        metric: 'Booked',
      },
      {
        id: 's4',
        title: 'Generate Meet Link',
        subtitle: 'Attach video room',
        kind: 'action',
        icon: 'video',
        x: 540,
        y: 380,
        step: 2,
        metric: 'Ready',
      },
      {
        id: 's5',
        title: 'Send Client Brief',
        subtitle: 'Agenda + prep email',
        kind: 'output',
        icon: 'mail',
        x: 790,
        y: 70,
        step: 3,
        metric: 'Sent',
      },
      {
        id: 's6',
        title: 'Update CRM Stage',
        subtitle: 'Move to Discovery',
        kind: 'output',
        icon: 'database',
        x: 790,
        y: 250,
        step: 3,
        metric: 'Updated',
      },
      {
        id: 's7',
        title: 'Slack Reminder',
        subtitle: 'Ping host 15m prior',
        kind: 'output',
        icon: 'slack',
        x: 790,
        y: 430,
        step: 3,
        metric: 'Queued',
      },
    ],
    edges: [
      { id: 'se1', from: 's1', to: 's2', step: 0 },
      { id: 'se2', from: 's2', to: 's3', step: 1 },
      { id: 'se3', from: 's2', to: 's4', step: 1 },
      { id: 'se4', from: 's3', to: 's5', step: 2 },
      { id: 'se5', from: 's3', to: 's6', step: 2 },
      { id: 'se6', from: 's4', to: 's5', step: 2 },
      { id: 'se7', from: 's4', to: 's7', step: 2 },
    ],
  },
  {
    id: 'invoice-sync',
    index: '03',
    shortTitle: 'Invoice & Sheet Sync',
    shortHint: '7-node finance flow',
    title: 'Invoice & Spreadsheet Auto-Sync',
    description:
      'Stop copy-pasting numbers across rows. Incoming invoices and PDFs are parsed by AI, verified against duplicates and tax rules, archived to Drive, logged in Sheets, and routed for instant approval.',
    badge: 'Zero manual entry',
    nodes: [
      {
        id: 'i1',
        title: 'Invoice Received',
        subtitle: 'PDF attachment trigger',
        kind: 'trigger',
        icon: 'file',
        x: 60,
        y: 250,
        step: 0,
        metric: 'Trigger',
      },
      {
        id: 'i2',
        title: 'AI OCR Extractor',
        subtitle: 'Parse line items & tax',
        kind: 'ai',
        icon: 'sparkles',
        x: 295,
        y: 250,
        step: 1,
        metric: '0.42s',
      },
      {
        id: 'i3',
        title: 'Verify & Dedupe',
        subtitle: 'Check master ledger',
        kind: 'action',
        icon: 'shield',
        x: 540,
        y: 120,
        step: 2,
        metric: 'Verified',
      },
      {
        id: 'i4',
        title: 'Archive to Drive',
        subtitle: 'Sort by vendor & month',
        kind: 'action',
        icon: 'folder',
        x: 540,
        y: 380,
        step: 2,
        metric: 'Saved',
      },
      {
        id: 'i5',
        title: 'Update Sheets',
        subtitle: 'Append verified row',
        kind: 'output',
        icon: 'sheets',
        x: 790,
        y: 70,
        step: 3,
        metric: 'Synced',
      },
      {
        id: 'i6',
        title: 'Finance Approval',
        subtitle: 'One-click Slack signoff',
        kind: 'output',
        icon: 'slack',
        x: 790,
        y: 250,
        step: 3,
        metric: 'Approved',
      },
      {
        id: 'i7',
        title: 'Confirm Receipt',
        subtitle: 'Auto-email vendor',
        kind: 'output',
        icon: 'checkfile',
        x: 790,
        y: 430,
        step: 3,
        metric: 'Sent',
      },
    ],
    edges: [
      { id: 'ie1', from: 'i1', to: 'i2', step: 0 },
      { id: 'ie2', from: 'i2', to: 'i3', step: 1 },
      { id: 'ie3', from: 'i2', to: 'i4', step: 1 },
      { id: 'ie4', from: 'i3', to: 'i5', step: 2 },
      { id: 'ie5', from: 'i3', to: 'i6', step: 2 },
      { id: 'ie6', from: 'i4', to: 'i5', step: 2 },
      { id: 'ie7', from: 'i4', to: 'i7', step: 2 },
    ],
  },
];

function NodeIcon({ icon }: { icon: FlowNodeDef['icon'] }) {
  switch (icon) {
    case 'mail':
      return <Mail className="h-4 w-4 text-[#EA4335]" />;
    case 'bot':
      return <Bot className="h-4 w-4 text-[var(--color-accent)]" />;
    case 'database':
      return <Database className="h-4 w-4 text-[var(--color-brand)]" />;
    case 'slack':
      return <MessageSquare className="h-4 w-4 text-[#E01E5A]" />;
    case 'calendar':
      return <Calendar className="h-4 w-4 text-[#4285F4]" />;
    case 'file':
      return <FileText className="h-4 w-4 text-[var(--color-brand)]" />;
    case 'sheets':
      return <Table2 className="h-4 w-4 text-[#0F9D58]" />;
    case 'webhook':
      return <Webhook className="h-4 w-4 text-[var(--color-accent)]" />;
    case 'sparkles':
      return <Sparkles className="h-4 w-4 text-[var(--color-accent)]" />;
    case 'shield':
      return <ShieldCheck className="h-4 w-4 text-emerald-600" />;
    case 'folder':
      return <FolderSync className="h-4 w-4 text-[#4285F4]" />;
    case 'video':
      return <Video className="h-4 w-4 text-[var(--color-accent)]" />;
    case 'users':
      return <Users className="h-4 w-4 text-[var(--color-brand)]" />;
    case 'chart':
      return <BarChart3 className="h-4 w-4 text-[#0F9D58]" />;
    case 'checkfile':
      return <FileCheck2 className="h-4 w-4 text-emerald-600" />;
  }
}

function buildInitialPositions(nodes: FlowNodeDef[]) {
  const map: Record<string, { x: number; y: number }> = {};
  for (const n of nodes) {
    map[n.id] = { x: n.x, y: n.y };
  }
  return map;
}

export function AutomationShowcaseSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeAutomation = AUTOMATIONS[selectedIndex];

  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() =>
    buildInitialPositions(AUTOMATIONS[0].nodes)
  );
  const [pan, setPan] = useState({ x: 16, y: 12 });
  const [zoom, setZoom] = useState(0.86);

  // Live step-by-step execution state (0..3 = active step, 4 = complete)
  const [execStep, setExecStep] = useState(0);
  const [runCycle, setRunCycle] = useState(0);

  const boardRef = useRef<HTMLDivElement>(null);

  const draggingNodeRef = useRef<{
    id: string;
    startClientX: number;
    startClientY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const panningRef = useRef<{
    startClientX: number;
    startClientY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const [isPanning, setIsPanning] = useState(false);

  // Reset layout & replay execution when switching automations
  useEffect(() => {
    setPositions(buildInitialPositions(activeAutomation.nodes));
    setPan({ x: 16, y: 12 });
    setZoom(0.86);
    setExecStep(0);
    setRunCycle((c) => c + 1);
  }, [activeAutomation]);

  // Continuous live execution loop across all 4 stages
  useEffect(() => {
    setExecStep(0);
    const timers: number[] = [];

    const runSequence = () => {
      setExecStep(0);
      timers.push(window.setTimeout(() => setExecStep(1), 850));
      timers.push(window.setTimeout(() => setExecStep(2), 1750));
      timers.push(window.setTimeout(() => setExecStep(3), 2650));
      timers.push(window.setTimeout(() => setExecStep(4), 3550));
    };

    runSequence();
    const interval = window.setInterval(runSequence, 5400);

    return () => {
      window.clearInterval(interval);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [activeAutomation.id, runCycle]);

  // Real whiteboard Ctrl+Wheel / Pinch-to-Zoom support
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.08 : -0.08;
      setZoom((z) => Math.min(1.45, Math.max(0.55, Number((z + delta).toFixed(2)))));
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  const handleReset = useCallback(() => {
    setPositions(buildInitialPositions(activeAutomation.nodes));
    setPan({ x: 16, y: 12 });
    setZoom(0.86);
  }, [activeAutomation.nodes]);

  const handleTriggerRun = useCallback(() => {
    setRunCycle((c) => c + 1);
  }, []);

  const handleNodePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    nodeId: string
  ) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    const pos = positions[nodeId];
    if (!pos) return;
    draggingNodeRef.current = {
      id: nodeId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: pos.x,
      originY: pos.y,
    };
  };

  const handleBoardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    panningRef.current = {
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
    setIsPanning(true);
  };

  const handleBoardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingNodeRef.current) {
      const drag = draggingNodeRef.current;
      const dx = (e.clientX - drag.startClientX) / zoom;
      const dy = (e.clientY - drag.startClientY) / zoom;
      setPositions((prev) => ({
        ...prev,
        [drag.id]: {
          x: drag.originX + dx,
          y: drag.originY + dy,
        },
      }));
      return;
    }

    if (panningRef.current) {
      const p = panningRef.current;
      setPan({
        x: p.originX + (e.clientX - p.startClientX),
        y: p.originY + (e.clientY - p.startClientY),
      });
    }
  };

  const handleBoardPointerUp = () => {
    draggingNodeRef.current = null;
    panningRef.current = null;
    setIsPanning(false);
  };

  return (
    <section
      id="solution"
      aria-label="Interactive Automation Solutions"
      className="relative w-full overflow-hidden bg-[var(--color-surface)] py-12 sm:py-16 lg:py-0"
    >
      <div className="relative grid min-h-[640px] w-full grid-cols-1 lg:min-h-[680px] lg:grid-cols-12">
        {/* LEFT HALF: Clean Heading, Description & 3 Interactive Switcher Boxes */}
        <div className="relative z-20 flex flex-col justify-center px-6 py-10 sm:px-10 lg:col-span-5 lg:py-20 lg:pr-10 lg:pl-[max(2.5rem,calc((100vw-1480px)/2+2.5rem))]">
          {/* Active Automation Copy */}
          <div className="min-h-[210px] sm:min-h-[225px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeAutomation.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-brand)]/8 px-3 py-1 font-[family-name:var(--font-display)] text-xs font-medium text-[var(--color-brand)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                  {activeAutomation.badge}
                </span>

                <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-[#0f0f0f] sm:text-3xl xl:text-4xl">
                  {activeAutomation.title}
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#737373] sm:text-[15px]">
                  {activeAutomation.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3 Interactive Small Boxes to Shift Between Automations */}
          <div
            role="tablist"
            aria-label="Choose an automation workflow"
            className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3"
          >
            {AUTOMATIONS.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                  className={`group relative flex cursor-pointer flex-col items-start justify-between gap-2.5 rounded-2xl border p-4 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-[var(--color-accent)] bg-white shadow-[0_10px_28px_rgba(0,94,205,0.12)]'
                      : 'border-black/8 bg-white/70 hover:border-black/20 hover:bg-white'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        isSelected ? 'text-[var(--color-accent)]' : 'text-[#737373]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-colors ${
                        isSelected ? 'bg-[var(--color-accent)]' : 'bg-black/10 group-hover:bg-black/25'
                      }`}
                    />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[-0.01em] text-[#0f0f0f]">
                      {item.shortTitle}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[#737373]">
                      {item.shortHint}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT HALF: Full-Bleed Borderless Real-World n8n Whiteboard (NO card wrapper) */}
        <div
          ref={boardRef}
          onPointerDown={handleBoardPointerDown}
          onPointerMove={handleBoardPointerMove}
          onPointerUp={handleBoardPointerUp}
          onPointerCancel={handleBoardPointerUp}
          onDoubleClick={handleReset}
          className={`relative h-[520px] w-full overflow-hidden bg-[#f7f9fc] select-none lg:col-span-7 lg:h-auto lg:min-h-[680px] ${
            isPanning ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            backgroundImage:
              'radial-gradient(rgba(20, 53, 106, 0.18) 1.25px, transparent 1.25px)',
            backgroundSize: `${24 * zoom}px ${24 * zoom}px`,
            backgroundPosition: `${pan.x}px ${pan.y}px`,
          }}
        >
          {/* Soft Faded Seam in the Middle between Left Content and Right Whiteboard */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-28 lg:block xl:w-36"
            style={{
              background:
                'linear-gradient(to right, #f2f2f2 0%, rgba(242,242,242,0.82) 38%, rgba(242,242,242,0) 100%)',
            }}
          />

          {/* Soft Top & Bottom Atmospheric Fades so Whiteboard Melts into #f2f2f2 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16"
            style={{
              background:
                'linear-gradient(to bottom, #f2f2f2 0%, rgba(242,242,242,0) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16"
            style={{
              background:
                'linear-gradient(to top, #f2f2f2 0%, rgba(242,242,242,0) 100%)',
            }}
          />

          {/* Top-Left Live Execution Status Pill */}
          <div className="pointer-events-none absolute top-6 left-6 z-20 inline-flex items-center gap-2 rounded-full border border-black/8 bg-white/90 px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.04em] text-[#0f0f0f] shadow-xs backdrop-blur-md lg:left-24">
            <span
              className={`h-2 w-2 rounded-full ${
                execStep === 4
                  ? 'bg-emerald-500'
                  : 'animate-pulse bg-[var(--color-accent)]'
              }`}
            />
            <span>
              {execStep === 4
                ? 'WORKFLOW COMPLETE · 7 NODES SYNCED'
                : `LIVE FLOW · EXECUTING STAGE ${execStep + 1} / 4`}
            </span>
          </div>

          {/* Top-Right Whiteboard Hint */}
          <div className="pointer-events-none absolute top-6 right-6 z-20 hidden rounded-full border border-black/6 bg-white/85 px-3 py-1.5 font-mono text-[10px] text-[#737373] backdrop-blur-md sm:block">
            Drag nodes · Pan canvas · Ctrl + scroll to zoom
          </div>

          {/* Infinite Pannable & Zoomable Whiteboard World */}
          <div
            className="absolute inset-0 origin-top-left"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            }}
          >
            {/* Live Dynamic SVG Bezier Cables */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              {activeAutomation.edges.map((edge) => {
                const fromPos = positions[edge.from];
                const toPos = positions[edge.to];
                if (!fromPos || !toPos) return null;

                const x1 = fromPos.x + NODE_W;
                const y1 = fromPos.y + NODE_H / 2;
                const x2 = toPos.x;
                const y2 = toPos.y + NODE_H / 2;
                const dx = Math.max(54, Math.abs(x2 - x1) * 0.48);
                const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

                const isEdgeActive = execStep >= edge.step + 1;
                const isEdgeFiring = execStep === edge.step;

                return (
                  <g key={edge.id}>
                    <path
                      d={d}
                      fill="none"
                      stroke={isEdgeActive || isEdgeFiring ? '#005ecd' : '#cbd5e1'}
                      strokeOpacity={isEdgeActive ? 0.6 : isEdgeFiring ? 0.85 : 0.9}
                      strokeWidth={isEdgeActive || isEdgeFiring ? 2.2 : 1.8}
                      className="transition-colors duration-300"
                    />

                    {(isEdgeFiring || isEdgeActive) && (
                      <path
                        d={d}
                        fill="none"
                        stroke="#005ecd"
                        strokeWidth="2.8"
                        strokeDasharray="18 148"
                        strokeLinecap="round"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="166"
                          to="0"
                          dur="1.1s"
                          repeatCount="indefinite"
                        />
                      </path>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Draggable n8n-Style Nodes */}
            {activeAutomation.nodes.map((node) => {
              const pos = positions[node.id] ?? { x: node.x, y: node.y };
              const isRunning = execStep === node.step;
              const isDone = execStep > node.step;

              return (
                <div
                  key={node.id}
                  onPointerDown={(e) => handleNodePointerDown(e, node.id)}
                  style={{
                    transform: `translate(${pos.x}px, ${pos.y}px)`,
                    width: NODE_W,
                    height: NODE_H,
                  }}
                  className={`absolute top-0 left-0 flex cursor-grab items-center gap-3 rounded-2xl border bg-white px-3.5 py-2.5 shadow-[0_8px_24px_rgba(15,15,15,0.06)] transition-shadow active:cursor-grabbing ${
                    isRunning
                      ? 'border-[var(--color-accent)] ring-4 ring-[var(--color-accent)]/15'
                      : isDone
                        ? 'border-emerald-500/45 shadow-[0_8px_24px_rgba(16,185,129,0.09)]'
                        : 'border-black/10 hover:border-black/25'
                  }`}
                >
                  {/* Input Port */}
                  {node.kind !== 'trigger' && (
                    <span
                      aria-hidden="true"
                      className={`absolute top-1/2 -left-[6px] h-3 w-3 -translate-y-1/2 rounded-full border-2 bg-white ${
                        isRunning || isDone
                          ? 'border-[var(--color-accent)]'
                          : 'border-slate-300'
                      }`}
                    />
                  )}

                  {/* Output Port */}
                  {node.step < 3 && (
                    <span
                      aria-hidden="true"
                      className={`absolute top-1/2 -right-[6px] h-3 w-3 -translate-y-1/2 rounded-full border-2 bg-white ${
                        isRunning || isDone
                          ? 'border-[var(--color-accent)]'
                          : 'border-slate-300'
                      }`}
                    />
                  )}

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f3f5f8]">
                    <NodeIcon icon={node.icon} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-[family-name:var(--font-display)] text-xs font-semibold text-[#0f0f0f]">
                      {node.title}
                    </p>
                    <p className="truncate text-[10px] text-[#737373]">
                      {node.subtitle}
                    </p>
                  </div>

                  {isDone && (
                    <span
                      title={node.metric}
                      className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm"
                    >
                      <Check className="h-3 w-3 stroke-[2.8]" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Floating Bottom-Right Whiteboard Controls */}
          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute right-6 bottom-6 z-20 flex items-center gap-1.5 rounded-full border border-black/10 bg-white/95 p-1.5 shadow-md backdrop-blur-md"
          >
            <button
              type="button"
              onClick={handleTriggerRun}
              title="Run workflow"
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--color-brand)] px-3.5 font-[family-name:var(--font-display)] text-[11px] font-medium text-white transition-colors hover:bg-[var(--color-brand-hover)]"
            >
              <Play className="h-3 w-3 fill-current" />
              <span>Run</span>
            </button>

            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.55, Number((z - 0.1).toFixed(2))))}
              aria-label="Zoom out"
              title="Zoom out"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#525252] transition-colors hover:bg-black/6 hover:text-black"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>

            <span className="min-w-[38px] text-center font-mono text-[10px] text-[#525252]">
              {Math.round(zoom * 100)}%
            </span>

            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.1).toFixed(2))))}
              aria-label="Zoom in"
              title="Zoom in"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#525252] transition-colors hover:bg-black/6 hover:text-black"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset whiteboard"
              title="Reset view & layout"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#525252] transition-colors hover:bg-black/6 hover:text-black"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
