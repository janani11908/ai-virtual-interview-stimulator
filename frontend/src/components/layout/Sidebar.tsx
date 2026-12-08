import Link from "next/link";
import { CircleHelp, Clock3, LayoutDashboard, UserRound } from "lucide-react";

const navigation = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/interview/setup", label: "New interview", icon: CircleHelp },
  { href: "/results/history", label: "Interview history", icon: Clock3 },
  { href: "/profile", label: "Profile", icon: UserRound },
];

export function Sidebar({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav className="space-y-1">
      {navigation.map(({ href, label, icon: Icon }) => {
        const active =
          pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
              active
                ? "bg-brand-50 text-brand-800"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <Icon size={18} strokeWidth={1.9} />
            {label}
            {href === "/interview/setup" && (
              <span className="ml-auto size-1.5 rounded-full bg-brand-500" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
