"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MenuEntry } from "@/modules/auth/domain/profile";
import { MenuIcon } from "@/ui/components/menu-icon";

/** Menú principal con la opción actual resaltada. */
export function SideNav({ items }: { items: MenuEntry[] }) {
  const pathname = usePathname();
  return (
    <ul className="side-nav-list">
      {items.map((item) => {
        const current = pathname === item.path || pathname.startsWith(`${item.path}/`);
        return (
          <li key={`${item.key}-${item.path}`}>
            <Link
              href={item.path}
              className="side-nav-link"
              aria-current={current ? "page" : undefined}
              title={item.description}
            >
              <MenuIcon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
