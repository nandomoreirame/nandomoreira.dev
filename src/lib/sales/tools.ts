/**
 * Tools named on the service pages: the builders a client's app may come
 * from, the agents of my own workflow and the stack I build with. A tool gets a logo only when its
 * real mark is available: from simple-icons, or as a local SVG in
 * src/icons/tools/ (Grok, Antigravity and Lovable from LobeHub Icons, MIT; the
 * Bolt "b" cut from its wordmark on svgl.app). The others show their name
 * alone, never a borrowed logo.
 */
export const TOOLS = {
  'claude-code': { name: 'Claude Code', icon: 'simple-icons:claude' },
  codex: { name: 'Codex', icon: 'simple-icons:openai' },
  grok: { name: 'Grok', icon: 'tools/grok' },
  agy: { name: 'Agy', icon: 'tools/antigravity' },
  cursor: { name: 'Cursor', icon: 'simple-icons:cursor' },
  lovable: { name: 'Lovable', icon: 'tools/lovable' },
  bolt: { name: 'Bolt', icon: 'tools/bolt' },
  v0: { name: 'v0', icon: 'simple-icons:v0' },
  replit: { name: 'Replit', icon: 'simple-icons:replit' },
  copilot: { name: 'GitHub Copilot', icon: 'simple-icons:githubcopilot' },
  nextjs: { name: 'Next.js', icon: 'simple-icons:nextdotjs' },
  astro: { name: 'Astro', icon: 'simple-icons:astro' },
  react: { name: 'React', icon: 'simple-icons:react' },
  tailwind: { name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
  hono: { name: 'Hono', icon: 'simple-icons:hono' },
  node: { name: 'Node.js', icon: 'simple-icons:nodedotjs' },
  typescript: { name: 'TypeScript', icon: 'simple-icons:typescript' },
  postgres: { name: 'PostgreSQL', icon: 'simple-icons:postgresql' },
  supabase: { name: 'Supabase', icon: 'simple-icons:supabase' },
  firebase: { name: 'Firebase', icon: 'simple-icons:firebase' },
  gcp: { name: 'Google Cloud', icon: 'simple-icons:googlecloud' },
  docker: { name: 'Docker', icon: 'simple-icons:docker' },
  'github-actions': { name: 'GitHub Actions', icon: 'simple-icons:githubactions' },
  python: { name: 'Python', icon: 'simple-icons:python' },
  polars: { name: 'Polars', icon: 'simple-icons:polars' },
  pandas: { name: 'pandas', icon: 'simple-icons:pandas' },
  fastapi: { name: 'FastAPI', icon: 'simple-icons:fastapi' },
  cloudflare: { name: 'Cloudflare', icon: 'simple-icons:cloudflare' },
  'search-console': { name: 'Search Console', icon: 'simple-icons:googlesearchconsole' },
} as const satisfies Record<string, Tool>;

export interface Tool {
  name: string;
  icon?: string;
}

export type ToolId = keyof typeof TOOLS;

export const TOOL_IDS = Object.keys(TOOLS) as [ToolId, ...ToolId[]];

/** The agents I work with, in the order the pages show them. */
export const AGENT_TOOLS: readonly ToolId[] = ['claude-code', 'codex', 'grok', 'agy', 'cursor'];

export const toolFor = (id: ToolId): Tool => TOOLS[id];
