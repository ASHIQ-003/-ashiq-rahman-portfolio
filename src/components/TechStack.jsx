import Section from "./Section";
import { techStack } from "../content";
import { 
  SiPython, SiJavascript, SiTypescript, SiReact, SiVite, 
  SiTailwindcss, SiHtml5, SiFlask, SiFastapi, SiPostgresql, 
  SiSqlite, SiVercel, SiSupabase, SiGit, SiGithub 
} from "react-icons/si";

// Map tool names to their respective React Icons
const getIconForTool = (toolName) => {
  const iconProps = { className: "w-6 h-6" };
  switch (toolName.toLowerCase()) {
    case "python": return <SiPython {...iconProps} className="w-6 h-6 text-[#3776AB]" />;
    case "javascript": return <SiJavascript {...iconProps} className="w-6 h-6 text-[#F7DF1E]" />;
    case "typescript": return <SiTypescript {...iconProps} className="w-6 h-6 text-[#3178C6]" />;
    case "react": return <SiReact {...iconProps} className="w-6 h-6 text-[#61DAFB]" />;
    case "vite": return <SiVite {...iconProps} className="w-6 h-6 text-[#646CFF]" />;
    case "tailwind css": return <SiTailwindcss {...iconProps} className="w-6 h-6 text-[#06B6D4]" />;
    case "html / css": return <SiHtml5 {...iconProps} className="w-6 h-6 text-[#E34F26]" />;
    case "flask": return <SiFlask {...iconProps} className="w-6 h-6 text-ink" />;
    case "fastapi": return <SiFastapi {...iconProps} className="w-6 h-6 text-[#009688]" />;
    case "postgresql": return <SiPostgresql {...iconProps} className="w-6 h-6 text-[#4169E1]" />;
    case "sqlite": return <SiSqlite {...iconProps} className="w-6 h-6 text-[#003B57]" />;
    case "vercel": return <SiVercel {...iconProps} className="w-6 h-6 text-ink" />;
    case "supabase": return <SiSupabase {...iconProps} className="w-6 h-6 text-[#3ECF8E]" />;
    case "git": return <SiGit {...iconProps} className="w-6 h-6 text-[#F05032]" />;
    case "github": return <SiGithub {...iconProps} className="w-6 h-6 text-ink" />;
    case "ml pipelines": return <span className="text-xl">⚙️</span>;
    case "threat detection": return <span className="text-xl">🛡️</span>;
    case "ai-assisted workflows": return <span className="text-xl">🤖</span>;
    case "rest apis": return <span className="text-xl">🔌</span>;
    default: return <span className="w-2.5 h-2.5 rounded-full bg-brand" />;
  }
};

export default function TechStack() {
  return (
    <Section id="stack" className="border-t border-border/50 pt-32 pb-24">
      
      {/* Header matching the screenshot's "MY STACK" style */}
      <div className="flex flex-col items-start gap-4 mb-20 max-w-2xl">
        <div className="flex items-center gap-3">
          <svg className="animate-[spin_4s_linear_infinite]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 29" width="20" fill="none">
            <circle cx="12.5" cy="5" r="4" fill="#1f1f22" />
            <circle cx="4" cy="12" r="4" fill="#1f1f22" />
            <circle cx="21" cy="12" r="4" fill="#1f1f22" />
            <circle cx="7" cy="22" r="4" fill="#1f1f22" />
            <circle cx="18" cy="22" r="4" fill="#1f1f22" />
            <circle cx="12.5" cy="14" r="4" fill="#00d2c8" />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-widest text-ink-muted">My Stack</span>
        </div>
      </div>

      {/* Stack Grid: Left side massive category, Right side inline items */}
      <div className="flex flex-col gap-12">
        {techStack.groups.map((g) => (
          <div key={g.name} className="grid lg:grid-cols-[1fr_2fr] gap-6 lg:gap-16 items-center border-b border-border/20 pb-12 last:border-0 last:pb-0">
            
            {/* Left: Brutalist Category Name */}
            <div>
              <h2 className="font-brutalist text-3xl sm:text-4xl tracking-wide text-ink uppercase opacity-90 hover:opacity-100 transition-opacity">
                {g.name}
              </h2>
            </div>

            {/* Right: Inline Tools with Icons */}
            <div className="flex flex-wrap items-center gap-x-10 gap-y-6 pt-2 lg:pt-0">
              {g.items.map((item) => (
                <div key={item} className="flex items-center gap-3 group cursor-default">
                  <div className="transition-transform duration-300 group-hover:scale-110">
                    {getIconForTool(item)}
                  </div>
                  <span className="font-medium text-ink/80 transition-colors duration-300 group-hover:text-ink text-base sm:text-lg">
                    {item}
                  </span>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>
    </Section>
  );
}
