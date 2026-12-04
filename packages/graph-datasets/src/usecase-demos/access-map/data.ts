/**
 * **Access map** — who reaches what, and where it goes: agents, the job each
 * holds, the models, files and tools a job reaches, the caps on each
 * destination, and the LLM providers and tool servers the agents send to. Read
 * left to right in five lanes; `data.lane` names a node's lane.
 *
 * It is the fixture for a **lane map**: every edge type the map draws appears at
 * least once, so `edgeTypes` and the legend have something to show for each, and
 * one path is **blocked** — `summariser-agent` sends to `cloud-llm-a`, whose cap
 * lets no file content through, so its runs are refused. Two nodes see nothing:
 * `brief-agent` holds no job, `eu-llm` carries no cap.
 *
 * | Lane (`data.lane`) | Nodes | `data.hue` |
 * |---|---|---|
 * | `agents` | 4 agents | `1` |
 * | `jobs` | 3 jobs | `'accent'` |
 * | `reach` | 2 models · 3 file paths · 3 tools | `8` · `2` · `7` |
 * | `caps` | 3 caps | `3` |
 * | `destinations` | 4 LLM providers · 2 tool servers | `5` |
 *
 * | Edge `type` | From → to |
 * |---|---|
 * | `job` | agent → its job |
 * | `model` · `read` · `read_write` · `none` · `tool` | job → what it reaches, at that level |
 * | `sends` · `sends_blocked` | agent → destination (a blocked agent's runs are refused) |
 * | `cap` | cap → the destination it governs |
 *
 * `data.hue` is a presentation hint — a categorical slot, or the theme accent —
 * so a consumer gets one colour per kind of node without inventing a palette.
 *
 * `settings` mounts ELK as `elk` (the consumer registers it) with each node
 * pinned to its lane's column, and draws every edge type through `edgeTypes`.
 *
 * @example
 * import { accessMap, accessMapSettings } from '@invana/graph-datasets/usecase-demos';
 */

import type { CanvasConfig } from '@invana/canvas';
import type { GraphEdge, GraphNode } from '@invana/graph';

export const accessMap: {
  /** `data.lane` is the lane key; `data.title` / `data.subtitle` what a card says; `data.hue` its colour. */
  nodes: (GraphNode & { data: { lane: string; title: string; subtitle?: string; hue: number | 'accent' } })[];
  edges: GraphEdge[];
} = {
  nodes: [
    { id: 'assistant', type: 'agent', data: { lane: 'agents', title: 'case-assistant', subtitle: 'the assistant', hue: 1 } },
    { id: 'summariser-agent', type: 'agent', data: { lane: 'agents', title: 'charge-sheet-summariser', subtitle: 'agent', hue: 1 } },
    { id: 'reminder-agent', type: 'agent', data: { lane: 'agents', title: 'hearing-reminder', subtitle: 'agent', hue: 1 } },
    { id: 'brief-agent', type: 'agent', data: { lane: 'agents', title: 'hearing-brief', subtitle: 'sees nothing', hue: 1 } },

    { id: 'analysts', type: 'job', data: { lane: 'jobs', title: 'Case analysts', subtitle: 'job', hue: 'accent' } },
    { id: 'summariser', type: 'job', data: { lane: 'jobs', title: 'Summariser', subtitle: 'job', hue: 'accent' } },
    { id: 'reminders', type: 'job', data: { lane: 'jobs', title: 'Reminders', subtitle: 'job', hue: 'accent' } },

    { id: 'case-files', type: 'model', data: { lane: 'reach', title: 'CaseFiles', subtitle: 'case-files · model', hue: 8 } },
    { id: 'billing', type: 'model', data: { lane: 'reach', title: 'Billing', subtitle: 'case-files · model', hue: 8 } },
    { id: 'cases', type: 'path', data: { lane: 'reach', title: 'cases/**', subtitle: 'case-store', hue: 2 } },
    { id: 'drafts', type: 'path', data: { lane: 'reach', title: 'drafts/summaries/**', subtitle: 'case-store', hue: 2 } },
    { id: 'sealed', type: 'path', data: { lane: 'reach', title: '**/sealed/**', subtitle: 'case-store', hue: 2 } },
    { id: 'search-messages', type: 'tool', data: { lane: 'reach', title: 'search_messages', subtitle: 'team-chat', hue: 7 } },
    { id: 'post-message', type: 'tool', data: { lane: 'reach', title: 'post_message', subtitle: 'team-chat', hue: 7 } },
    { id: 'web-search-tool', type: 'tool', data: { lane: 'reach', title: 'web_search', subtitle: 'web-search', hue: 7 } },

    { id: 'cloud-safe', type: 'cap', data: { lane: 'caps', title: 'Cloud safe', subtitle: 'cap', hue: 3 } },
    { id: 'in-house', type: 'cap', data: { lane: 'caps', title: 'In-house full', subtitle: 'cap', hue: 3 } },
    { id: 'metadata-only', type: 'cap', data: { lane: 'caps', title: 'Metadata only', subtitle: 'cap', hue: 3 } },

    { id: 'cloud-llm-a', type: 'llm', data: { lane: 'destinations', title: 'cloud-llm-a', subtitle: 'Cloud', hue: 5 } },
    { id: 'team-chat', type: 'mcp', data: { lane: 'destinations', title: 'team-chat', subtitle: 'Cloud', hue: 5 } },
    { id: 'web-search', type: 'mcp', data: { lane: 'destinations', title: 'web-search', subtitle: 'Cloud', hue: 5 } },
    { id: 'local-llm', type: 'llm', data: { lane: 'destinations', title: 'local-llm', subtitle: 'Private', hue: 5 } },
    { id: 'cloud-llm-b', type: 'llm', data: { lane: 'destinations', title: 'cloud-llm-b', subtitle: 'Cloud', hue: 5 } },
    { id: 'eu-llm', type: 'llm', data: { lane: 'destinations', title: 'eu-llm', subtitle: 'Cloud · sees nothing', hue: 5 } },
  ],
  edges: [
    { id: 'j1', type: 'job', source: 'assistant', target: 'analysts' },
    { id: 'j2', type: 'job', source: 'summariser-agent', target: 'summariser' },
    { id: 'j3', type: 'job', source: 'reminder-agent', target: 'reminders' },

    { id: 'r1', type: 'model', source: 'analysts', target: 'case-files' },
    { id: 'r2', type: 'model', source: 'analysts', target: 'billing' },
    { id: 'r3', type: 'read', source: 'analysts', target: 'cases' },
    { id: 'r4', type: 'none', source: 'analysts', target: 'sealed' },
    { id: 'r5', type: 'tool', source: 'analysts', target: 'search-messages' },
    { id: 'r6', type: 'tool', source: 'analysts', target: 'web-search-tool' },
    { id: 'r7', type: 'model', source: 'summariser', target: 'case-files' },
    { id: 'r8', type: 'read', source: 'summariser', target: 'cases' },
    { id: 'r9', type: 'read_write', source: 'summariser', target: 'drafts' },
    { id: 'r10', type: 'none', source: 'summariser', target: 'sealed' },
    { id: 'r11', type: 'model', source: 'reminders', target: 'case-files' },
    { id: 'r12', type: 'tool', source: 'reminders', target: 'post-message' },

    { id: 's1', type: 'sends', source: 'assistant', target: 'cloud-llm-a' },
    { id: 's2', type: 'sends_blocked', source: 'summariser-agent', target: 'cloud-llm-a' },
    { id: 's3', type: 'sends', source: 'reminder-agent', target: 'local-llm' },
    { id: 's4', type: 'sends', source: 'brief-agent', target: 'local-llm' },

    { id: 'c1', type: 'cap', source: 'cloud-safe', target: 'cloud-llm-a' },
    { id: 'c2', type: 'cap', source: 'cloud-safe', target: 'team-chat' },
    { id: 'c3', type: 'cap', source: 'cloud-safe', target: 'web-search' },
    { id: 'c4', type: 'cap', source: 'in-house', target: 'local-llm' },
    { id: 'c5', type: 'cap', source: 'metadata-only', target: 'cloud-llm-b' },
  ],
};

/** The lanes, left to right, keyed as `data.lane` names them. */
export const accessMapLanes = [
  { key: 'agents', title: 'AGENTS' },
  { key: 'jobs', title: 'THEIR JOB POLICY' },
  { key: 'reach', title: 'MODELS · FILES · TOOLS' },
  { key: 'caps', title: 'CAPS' },
  { key: 'destinations', title: 'LLM PROVIDERS · MCP SERVERS' },
];

/**
 * The look: ELK layered left to right, each node pinned to its lane's column
 * (`partition` over `data.lane`), a node drawn as a rounded box labelled with
 * its title, and every edge type drawn through `edgeTypes` — solid for what a
 * job reaches, dashed red for what it may not, dotted for where an agent sends.
 * Colours are fixed literals so the legend reads the same in either theme.
 */
export const settings: CanvasConfig = {
  activeLayout: 'elk',
  fitOnLoad: true,
  layers: {
    background: { type: 'pattern', patternType: 'dots', alpha: 0.4 },
    graph: {
      nodeStructureTemplates: {
        laneBox: { name: 'laneBox', kind: 'simple', shape: { kind: 'rect', width: 200, height: 36, cornerRadius: 8 } },
      },
      nodeTypes: {
        agent: { structure: 'laneBox', styling: '', bindings: { label: 'data.title' } },
        job: { structure: 'laneBox', styling: '', bindings: { label: 'data.title' } },
        model: { structure: 'laneBox', styling: '', bindings: { label: 'data.title' } },
        path: { structure: 'laneBox', styling: '', bindings: { label: 'data.title' } },
        tool: { structure: 'laneBox', styling: '', bindings: { label: 'data.title' } },
        cap: { structure: 'laneBox', styling: '', bindings: { label: 'data.title' } },
        llm: { structure: 'laneBox', styling: '', bindings: { label: 'data.title' } },
        mcp: { structure: 'laneBox', styling: '', bindings: { label: 'data.title' } },
      },
      edge: { style: { arrowTargetShape: 'triangle', arrowTargetSize: 7, shape: { pathType: 'bezier' } } },
      edgeTypes: {
        job: { strokeColor: 0x3b82f6, strokeWidth: 1.25 },
        model: { strokeColor: 0x8a8f98, strokeWidth: 1.25 },
        read: { strokeColor: 0x0ea5e9, strokeWidth: 1.25 },
        read_write: { strokeColor: 0xf59e0b, strokeWidth: 2 },
        none: { strokeColor: 0xef4444, strokeWidth: 2, strokeDashArray: [5, 4] },
        tool: { strokeColor: 0x8b5cf6, strokeWidth: 1.25 },
        sends: { strokeColor: 0x8a8f98, strokeWidth: 1, strokeDashArray: [2, 4] },
        sends_blocked: { strokeColor: 0xef4444, strokeWidth: 2, strokeDashArray: [2, 4] },
        cap: { strokeColor: 0x14b8a6, strokeWidth: 1.25 },
      },
    },
  },
  layouts: {
    elk: {
      algorithm: 'layered',
      direction: 'RIGHT',
      nodeSpacing: 24,
      layerSpacing: 90,
      partition: { bind: 'data.lane', map: { agents: 0, jobs: 1, reach: 2, caps: 3, destinations: 4 } },
    },
  },
  behaviours: {
    color: { enabled: false },
  },
} as unknown as CanvasConfig;
