"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BadgeCheck,
  Briefcase,
  ClipboardList,
  FileText,
  Plus,
  ShieldCheck,
  Trash2,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Role } from "@/lib/schemas/user";
import { m } from "@/messages/en";

type Item = { href: string; label: string; icon: LucideIcon };

const account: Item = { href: "/account", label: m.nav.account, icon: UserRound };

const ITEMS: Record<Role, Item[]> = {
  homeowner: [
    { href: "/requests", label: m.nav.myRequests, icon: ClipboardList },
    { href: "/requests/new", label: m.nav.newRequest, icon: Plus },
    account,
  ],
  contractor: [
    { href: "/contractor/jobs", label: m.nav.jobs, icon: Briefcase },
    { href: "/contractor/quotes", label: m.nav.myQuotes, icon: FileText },
    { href: "/contractor/profile", label: m.nav.profile, icon: BadgeCheck },
    account,
  ],
  admin: [
    { href: "/admin/contractors", label: m.nav.contractors, icon: ShieldCheck },
    { href: "/admin/deletion-requests", label: m.nav.deletionRequests, icon: Trash2 },
    account,
  ],
};

// Bottom tab bar on phones, inline links in the header from md up.
export function NavLinks({ role }: { role: Role }) {
  const pathname = usePathname();
  const items = ITEMS[role];
  // The longest matching href wins so /requests/new does not also light up /requests.
  const active = items
    .filter((i) => pathname === i.href || pathname.startsWith(`${i.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <nav
      aria-label={m.nav.label}
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background pb-[env(safe-area-inset-bottom)] md:static md:border-0 md:pb-0"
    >
      <ul className="grid auto-cols-fr grid-flow-col md:flex md:gap-1">
        {items.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={active === href ? "page" : undefined}
              className={cn(
                "flex min-h-14 flex-col items-center justify-center gap-0.5 px-2 text-xs font-medium text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:min-h-11 md:flex-row md:gap-2 md:rounded-lg md:px-3 md:text-sm md:hover:bg-muted",
                "aria-[current=page]:text-primary md:aria-[current=page]:bg-muted",
              )}
            >
              <Icon aria-hidden className="size-5 md:size-4" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
