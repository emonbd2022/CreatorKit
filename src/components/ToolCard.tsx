import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface ToolCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color?: string;
}

export function ToolCard({ title, description, icon: Icon, href, color = "text-orange-500" }: ToolCardProps) {
  return (
    <Link 
      to={href}
      className="group block p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-300"
    >
      <div className={cn("mb-4 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 w-fit group-hover:scale-110 transition-transform duration-300", color)}>
        <Icon size={24} />
      </div>
      <h3 className="text-lg font-semibold mb-2 text-zinc-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
        {title}
      </h3>
      <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
        {description}
      </p>
    </Link>
  );
}
