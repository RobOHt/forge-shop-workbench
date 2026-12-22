import { createSignal, For, Match, Switch } from 'solid-js';
import {
  Activity,
  Box,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  ShieldCheck,
} from 'lucide-solid';
import { CamDfmTab } from './components/CamDfmTab';
import { LiveSyncFloorTab } from './components/LiveSyncFloorTab';
import { ShopBrainTab } from './components/ShopBrainTab';
import { AuditSuiteTab } from './components/AuditSuiteTab';

type WorkbenchTab = 'cam-dfm' | 'live-sync' | 'shop-brain' | 'audit';

interface NavItem {
  id: WorkbenchTab;
  label: string;
  subtitle: string;
  badge: string;
  icon: typeof Box;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'cam-dfm',
    label: '3D Tool-Library DFM & CAM',
    subtitle: 'B-Rep DFM, Threads, G-Code',
    badge: '3D + CAM',
    icon: Box,
  },
  {
    id: 'live-sync',
    label: 'Order → Part → Unit Sync',
    subtitle: 'Scheduler + Kiosk /locks',
    badge: 'LIVE',
    icon: Layers,
  },
  {
    id: 'shop-brain',
    label: 'Shop Brain Agents',
    subtitle: '3-Timescale Monitors',
    badge: 'AGENTS',
    icon: Cpu,
  },
  {
    id: 'audit',
    label: 'Live Product Audit & Fixes',
    subtitle: 'Reproducers + 24 Checks',
    badge: 'AUDIT',
    icon: ShieldCheck,
  },
];

export function App() {
  const [activeTab, setActiveTab] = createSignal<WorkbenchTab>('cam-dfm');

  return (
    <div class="flex min-h-screen w-full bg-forge-bg text-slate-900">
      {/* Forge-styled dark navy left navigation rail */}
      <aside class="flex w-64 shrink-0 flex-col bg-forge-navy text-white shadow-lg">
        <div class="border-b border-white/10 px-5 py-5">
          <div class="flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 font-mono text-lg font-bold tracking-tight text-white ring-1 ring-white/20">
              FW
            </div>
            <div>
              <h1 class="text-base font-bold leading-tight tracking-tight">
                Forge Workbench
              </h1>
              <p class="text-[11px] text-slate-300">
                CAM, Live-Sync &amp; Shop Brain
              </p>
            </div>
          </div>
          <div class="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px]">
            <span class="rounded bg-white/10 px-1.5 py-0.5 text-slate-200">
              SolidJS
            </span>
            <span class="rounded bg-white/10 px-1.5 py-0.5 text-slate-200">
              Three.js
            </span>
            <span class="rounded bg-white/10 px-1.5 py-0.5 text-slate-200">
              TypeScript
            </span>
          </div>
        </div>

        <nav class="flex-1 space-y-1 px-3 py-4" aria-label="Workbench Modules">
          <For each={NAV_ITEMS}>
            {(item) => {
              const Icon = item.icon;
              const isActive = () => activeTab() === item.id;
              return (
                <button
                  type="button"
                  data-testid={`nav-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  class={`group flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition ${
                    isActive()
                      ? 'bg-white text-forge-navy shadow-sm'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon
                    class={`mt-0.5 h-4 w-4 shrink-0 ${
                      isActive() ? 'text-forge-navy' : 'text-slate-300'
                    }`}
                  />
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-1">
                      <span class="truncate text-xs font-semibold">
                        {item.label}
                      </span>
                      <span
                        class={`rounded px-1 py-0.5 font-mono text-[9px] font-bold ${
                          isActive()
                            ? 'bg-forge-navy/10 text-forge-navy'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p
                      class={`mt-0.5 truncate text-[11px] ${
                        isActive() ? 'text-slate-600' : 'text-slate-400'
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            }}
          </For>
        </nav>

        <div class="border-t border-white/10 px-4 py-4 text-[11px] text-slate-300">
          <div class="mb-2 flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
            <Activity class="h-3.5 w-3.5" />
            <span>Built from live forgejobshop.com test</span>
          </div>
          <p class="leading-relaxed text-slate-400">
            Independent engineering prototype by Robin Zhong using Forge&apos;s
            published tool library &amp; live STEP quoting findings.
          </p>
          <div class="mt-3 flex flex-col gap-1.5">
            <a
              href="https://github.com/RobOHt/forge-shop-workbench"
              target="_blank"
              rel="noreferrer"
              class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-white"
            >
              <GitBranch class="h-3.5 w-3.5" />
              <span>RobOHt/forge-shop-workbench</span>
              <ExternalLink class="h-3 w-3 opacity-70" />
            </a>
            <div class="flex items-center gap-2 pt-1 font-mono text-[10px] text-slate-400">
              <a
                href="./samples/motor_mount_bracket.step"
                download=""
                class="underline decoration-slate-500 hover:text-white"
              >
                motor_mount.step
              </a>
              <span>·</span>
              <a
                href="./samples/deep_pocket_dfm_test.step"
                download=""
                class="underline decoration-slate-500 hover:text-white"
              >
                deep_pocket.step
              </a>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content area */}
      <main class="flex min-w-0 flex-1 flex-col overflow-x-hidden">
        <header class="flex flex-wrap items-center justify-between gap-2 border-b border-forge-border bg-white px-6 py-3">
          <div>
            <h2 class="text-sm font-bold text-forge-navy">
              {NAV_ITEMS.find((n) => n.id === activeTab())?.label}
            </h2>
            <p class="text-xs text-slate-500">
              {activeTab() === 'cam-dfm' &&
                'Tool-library DFM preflight, tap-drill 3D thread annotations, and manual CAM operation overrides with live G-code'}
              {activeTab() === 'live-sync' &&
                'Order → Part → Serialized Unit state synchronization with pessimistic /locks and scrap/rework auto-splitting'}
              {activeTab() === 'shop-brain' &&
                'Inspectable agents at seconds-minutes, hours, and days-weeks timescales with human-in-the-loop plan approvals'}
              {activeTab() === 'audit' &&
                'Reproducible live forgejobshop.com bugs (Draft Marking reload drop, Acetal 83e-5 freight leak, signup validation) and verified checks'}
            </p>
          </div>
          <div class="flex items-center gap-2 font-mono text-[11px]">
            <span class="rounded-full bg-slate-100 px-2.5 py-1 text-slate-700">
              Tool Library: 3xD / 5xD / 8xD · M1.6–M12
            </span>
            <span class="rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700 ring-1 ring-emerald-200">
              42 Vitest · 24 Live Checks
            </span>
          </div>
        </header>

        <div class="flex-1 p-5">
          <Switch>
            <Match when={activeTab() === 'cam-dfm'}>
              <CamDfmTab initialPresetId="deep_pocket_dfm_test" />
            </Match>
            <Match when={activeTab() === 'live-sync'}>
              <LiveSyncFloorTab />
            </Match>
            <Match when={activeTab() === 'shop-brain'}>
              <ShopBrainTab />
            </Match>
            <Match when={activeTab() === 'audit'}>
              <AuditSuiteTab />
            </Match>
          </Switch>
        </div>
      </main>
    </div>
  );
}

export default App;
