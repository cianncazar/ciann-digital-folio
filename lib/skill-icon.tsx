import type { IconType, IconBaseProps } from "react-icons";

// Claude / Anthropic — not yet in react-icons v4, so inlined manually
const ClaudeIcon: IconType = ({ className, style }: IconBaseProps) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.827 3.52h-3.654L1 19.835h3.789l1.97-5.018h7.077l1.97 5.018H19.5L13.827 3.52zm-1.827 2.987 2.534 6.455H9.466l2.534-6.455z" />
  </svg>
);
import {
  SiFigma, SiReact, SiVuedotjs, SiAngular, SiNextdotjs, SiSvelte,
  SiTypescript, SiJavascript, SiPython, SiNodedotjs, SiDeno,
  SiHtml5, SiCss3, SiTailwindcss, SiSass, SiBootstrap,
  SiGit, SiGithub, SiGitlab, SiDocker, SiKubernetes,
  SiAmazonaws, SiGooglecloud, SiMicrosoftazure,
  SiFirebase, SiSupabase, SiMongodb, SiPostgresql, SiMysql, SiRedis,
  SiGraphql, SiRedux, SiJest, SiVitest, SiWebpack, SiVite,
  SiFlutter, SiSwift, SiKotlin, SiDart,
  SiPhp, SiLaravel, SiRuby, SiRubyonrails, SiGo, SiRust,
  SiCsharp, SiCplusplus, SiBlender, SiUnity, SiUnrealengine,
  SiAdobephotoshop, SiAdobeillustrator, SiAdobeaftereffects,
  SiAdobepremierepro, SiAdobexd, SiAdobeindesign,
  SiWebflow, SiWordpress, SiFramer, SiNotion,
  SiVercel, SiNetlify, SiLinux, SiNpm,
  SiVisualstudiocode, SiJira, SiTrello, SiSlack,
  SiThreedotjs, SiGreensock, SiStorybook,
} from "react-icons/si";

const SKILL_ICON_MAP: Record<string, IconType> = {
  // Design
  figma: SiFigma,
  photoshop: SiAdobephotoshop,
  "adobe photoshop": SiAdobephotoshop,
  illustrator: SiAdobeillustrator,
  "adobe illustrator": SiAdobeillustrator,
  "after effects": SiAdobeaftereffects,
  "adobe after effects": SiAdobeaftereffects,
  "premiere pro": SiAdobepremierepro,
  "adobe premiere": SiAdobepremierepro,
  "adobe premiere pro": SiAdobepremierepro,
  xd: SiAdobexd,
  "adobe xd": SiAdobexd,
  indesign: SiAdobeindesign,
  "adobe indesign": SiAdobeindesign,
  webflow: SiWebflow,
  framer: SiFramer,
  blender: SiBlender,

  // Web frameworks
  react: SiReact,
  "react.js": SiReact,
  reactjs: SiReact,
  vue: SiVuedotjs,
  "vue.js": SiVuedotjs,
  vuejs: SiVuedotjs,
  angular: SiAngular,
  next: SiNextdotjs,
  "next.js": SiNextdotjs,
  nextjs: SiNextdotjs,
  svelte: SiSvelte,

  // Languages
  typescript: SiTypescript,
  javascript: SiJavascript,
  js: SiJavascript,
  ts: SiTypescript,
  python: SiPython,
  php: SiPhp,
  ruby: SiRuby,
  go: SiGo,
  golang: SiGo,
  rust: SiRust,
  swift: SiSwift,
  kotlin: SiKotlin,
  dart: SiDart,
  "c#": SiCsharp,
  csharp: SiCsharp,
  "c++": SiCplusplus,
  cpp: SiCplusplus,

  // Markup & style
  html: SiHtml5,
  html5: SiHtml5,
  css: SiCss3,
  css3: SiCss3,
  tailwind: SiTailwindcss,
  "tailwind css": SiTailwindcss,
  tailwindcss: SiTailwindcss,
  sass: SiSass,
  scss: SiSass,
  bootstrap: SiBootstrap,

  // Runtime / backend
  node: SiNodedotjs,
  "node.js": SiNodedotjs,
  nodejs: SiNodedotjs,
  deno: SiDeno,
  laravel: SiLaravel,
  rails: SiRubyonrails,
  "ruby on rails": SiRubyonrails,

  // Data / state
  graphql: SiGraphql,
  redux: SiRedux,
  mongodb: SiMongodb,
  postgres: SiPostgresql,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  redis: SiRedis,
  firebase: SiFirebase,
  supabase: SiSupabase,

  // Cloud / DevOps
  docker: SiDocker,
  kubernetes: SiKubernetes,
  aws: SiAmazonaws,
  "amazon web services": SiAmazonaws,
  gcp: SiGooglecloud,
  "google cloud": SiGooglecloud,
  azure: SiMicrosoftazure,
  vercel: SiVercel,
  netlify: SiNetlify,
  linux: SiLinux,
  npm: SiNpm,

  // Version control & tools
  git: SiGit,
  github: SiGithub,
  gitlab: SiGitlab,
  vscode: SiVisualstudiocode,
  "vs code": SiVisualstudiocode,
  jira: SiJira,
  trello: SiTrello,
  slack: SiSlack,
  notion: SiNotion,
  wordpress: SiWordpress,

  // Testing / build
  jest: SiJest,
  vitest: SiVitest,
  webpack: SiWebpack,
  vite: SiVite,
  storybook: SiStorybook,

  // 3D / animation
  "three.js": SiThreedotjs,
  threejs: SiThreedotjs,
  gsap: SiGreensock,
  unity: SiUnity,
  "unreal engine": SiUnrealengine,
  unreal: SiUnrealengine,

  // Mobile
  flutter: SiFlutter,

  // AI
  claude: ClaudeIcon,
  anthropic: ClaudeIcon,
};

export function getSkillIcon(name: string): IconType | null {
  return SKILL_ICON_MAP[name.toLowerCase().trim()] ?? null;
}
