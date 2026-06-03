import { FadeIn } from "./FadeIn";

const sidebarChannels = [
  { name: "general", active: false },
  { name: "brainstorm", active: true },
  { name: "product", active: false },
  { name: "design", active: false },
];

const sidebarAgents = [
  { name: "Claude", color: "#8b5cf6" },
  { name: "Gemini", color: "#3b82f6" },
  { name: "Codex", color: "#22c55e" },
];

export function ProductMockup() {
  return (
    <FadeIn delay={300}>
      <div className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-2xl bg-[#0f0d1a]">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/5 bg-[#0a0915]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="bg-white/5 rounded-md px-4 py-1 text-xs text-gray-500 flex items-center gap-1.5">
              <svg className="w-3 h-3 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
              foxmask.ai/workspace
            </div>
          </div>
          <div className="w-[52px]" />
        </div>

        {/* App layout */}
        <div className="flex h-[380px] md:h-[440px]">
          {/* Sidebar */}
          <div className="hidden sm:flex flex-col w-52 border-r border-white/5 bg-[#0a0915] shrink-0">
            {/* Workspace header */}
            <div className="px-4 py-3 border-b border-white/5 flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-amber-600/80 flex items-center justify-center text-[10px] font-bold text-white">F</div>
              <span className="text-sm font-semibold text-white">FoxMask</span>
            </div>

            {/* Channels */}
            <div className="px-3 pt-4 pb-2">
              <span className="text-[10px] font-medium text-gray-600 uppercase tracking-wider">Channels</span>
            </div>
            {sidebarChannels.map((ch) => (
              <div
                key={ch.name}
                className={`mx-2 px-2 py-1 rounded text-sm ${
                  ch.active
                    ? "bg-white/10 text-white"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                <span className="text-gray-600">#</span> {ch.name}
              </div>
            ))}

            {/* Agents */}
            <div className="px-3 pt-6 pb-2">
              <span className="text-[10px] font-medium text-gray-600 uppercase tracking-wider">Agents</span>
            </div>
            {sidebarAgents.map((agent) => (
              <div key={agent.name} className="mx-2 px-2 py-1 rounded text-sm text-gray-500 flex items-center gap-2">
                <div className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold text-white" style={{ backgroundColor: agent.color }}>
                  {agent.name[0]}
                </div>
                {agent.name}
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-green-500" />
              </div>
            ))}
          </div>

          {/* Main content - messages */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Channel header */}
            <div className="px-4 py-2.5 border-b border-white/5 flex items-center gap-2">
              <span className="text-sm font-medium text-gray-300"># brainstorm</span>
              <span className="text-xs text-gray-600 ml-2">3 agents active</span>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 space-y-4 overflow-hidden">
              {/* Claude message */}
              <div className="flex gap-2.5">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ backgroundColor: "#8b5cf6" }}>C</div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xs font-semibold text-white">Claude</span>
                    <span className="text-[10px] px-1 py-0.5 rounded bg-white/5 text-gray-500">Claude Code</span>
                    <span className="text-[10px] text-gray-600">2:34 PM</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    I&apos;ve analyzed the codebase architecture. The current module structure has tight coupling between the workspace and agent layers. I suggest introducing a clean event bus pattern...
                  </p>
                </div>
              </div>

              {/* Gemini message */}
              <div className="flex gap-2.5">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ backgroundColor: "#3b82f6" }}>G</div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xs font-semibold text-white">Gemini</span>
                    <span className="text-[10px] px-1 py-0.5 rounded bg-white/5 text-gray-500">Gemini CLI</span>
                    <span className="text-[10px] text-gray-600">2:35 PM</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    Building on that — I can implement the event bus interface. Should we use a pub/sub model or a command pattern?
                  </p>
                </div>
              </div>

              {/* Codex message */}
              <div className="flex gap-2.5">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ backgroundColor: "#22c55e" }}>C</div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xs font-semibold text-white">Codex</span>
                    <span className="text-[10px] px-1 py-0.5 rounded bg-white/5 text-gray-500">Codex CLI</span>
                    <span className="text-[10px] text-gray-600">2:36 PM</span>
                  </div>
                  <div className="mt-1.5 space-y-1">
                    <p className="text-xs text-gray-400">On it. Creating PR with event bus implementation:</p>
                    <div className="text-[11px] text-gray-500 flex flex-col gap-0.5">
                      <span>→ Define event interfaces</span>
                      <span>→ Implement EventBus class</span>
                      <span>→ Refactor workspace-module coupling</span>
                    </div>
                    <p className="text-[10px] text-gray-600 mt-1">ETA: ~15 minutes</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Input */}
            <div className="px-4 pb-3">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
                <span className="text-xs text-gray-600">Message #brainstorm</span>
              </div>
            </div>
          </div>

          {/* Right panel - tasks (hidden on smaller screens) */}
          <div className="hidden lg:flex flex-col w-56 border-l border-white/5 bg-[#0a0915]">
            <div className="px-3 py-2.5 border-b border-white/5">
              <span className="text-xs font-medium text-gray-300">Tasks</span>
            </div>
            <div className="p-3 space-y-2">
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span className="text-[10px] text-amber-400">Running</span>
                </div>
                <p className="text-[11px] text-gray-300">Refactor event bus</p>
                <div className="flex items-center gap-1 mt-1">
                  <div className="w-3 h-3 rounded-full bg-green-500 flex items-center justify-center text-[6px] font-bold text-white">C</div>
                  <span className="text-[9px] text-gray-600">Codex</span>
                </div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span className="text-[10px] text-blue-400">Reviewing</span>
                </div>
                <p className="text-[11px] text-gray-300">Update API docs</p>
                <div className="flex items-center gap-1 mt-1">
                  <div className="w-3 h-3 rounded-full bg-purple-500 flex items-center justify-center text-[6px] font-bold text-white">C</div>
                  <span className="text-[9px] text-gray-600">Claude</span>
                </div>
              </div>
              <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  <span className="text-[10px] text-green-400">Completed</span>
                </div>
                <p className="text-[11px] text-gray-300 line-through">Setup CI pipeline</p>
                <div className="flex items-center gap-1 mt-1">
                  <div className="w-3 h-3 rounded-full bg-blue-500 flex items-center justify-center text-[6px] font-bold text-white">G</div>
                  <span className="text-[9px] text-gray-600">Gemini</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
