import Icon, { type IconName } from "./Icon";

const items: { icon: IconName; text: string }[] = [
  { icon: "bolt",        text: "React & Next.js" },
  { icon: "bot",         text: "RAG Chatbots" },
  { icon: "diamond",     text: "LangChain" },
  { icon: "globe",       text: "Full-Stack Dev" },
  { icon: "brain",       text: "OpenAI & Claude" },
  { icon: "database",    text: "Vector Databases" },
  { icon: "cloud",       text: "Cloud Deployment" },
  { icon: "chart",       text: "AI Analytics" },
  { icon: "shield",      text: "Auth & Security" },
  { icon: "rocket",      text: "API Development" },
  { icon: "palette",     text: "UI/UX Design" },
  { icon: "smartphone",  text: "Mobile Responsive" },
];

export default function MarqueeBand() {
  // Duplicate for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden bg-taupe py-5 border-y border-taupe-light">

      <div className="flex animate-marquee" style={{ width: "max-content" }}>
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 px-7 whitespace-nowrap select-none"
          >
            <Icon name={item.icon} className="w-4 h-4 text-blush/80" />
            <span className="text-sm font-medium text-parchment/80 tracking-wide">
              {item.text}
            </span>
            <span className="w-1 h-1 rounded-full bg-blush/50 ml-4" />
          </div>
        ))}
      </div>
    </div>
  );
}
