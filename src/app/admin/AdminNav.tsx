import Link from "next/link";
import { cn } from "@/lib/format";

const items = [
  { href: "/admin", label: "Enquiries", key: "enquiries" },
  { href: "/admin/stock", label: "Stock", key: "stock" },
  { href: "/admin/users", label: "Members", key: "users" },
  { href: "/admin/subscribers", label: "Newsletter", key: "subscribers" },
] as const;

export function AdminNav({ active }: { active: (typeof items)[number]["key"] }) {
  return (
    <nav aria-label="Admin" className="mb-10 flex flex-wrap gap-2 border-b border-white/10 pb-6">
      {items.map((i) => (
        <Link
          key={i.key}
          href={i.href}
          aria-current={active === i.key ? "page" : undefined}
          className={cn(
            "rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
            active === i.key ? "border-white bg-white text-ink" : "border-white/15 text-silver hover:border-white/40 hover:text-white",
          )}
        >
          {i.label}
        </Link>
      ))}
    </nav>
  );
}
