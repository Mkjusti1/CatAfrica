"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookIcon,
  HomeIcon,
  ImageIcon,
  MusicIcon,
  RosaryIcon,
} from "./Icons";

const tabs = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/mass", label: "Mass", Icon: BookIcon },
  { href: "/prayer", label: "Prayer", Icon: RosaryIcon },
  { href: "/media", label: "Media", Icon: MusicIcon },
  { href: "/art", label: "Art", Icon: ImageIcon },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md border-t border-line bg-white px-2 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <ul className="grid grid-cols-5 gap-1">
        {tabs.map(({ href, label, Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[52px] flex-col items-center justify-center gap-0.5 ${
                  active ? "text-forest" : "text-muted"
                }`}
              >
                <span
                  className={`flex h-[30px] w-[52px] items-center justify-center rounded-full ${
                    active ? "bg-[#DCE8DF]" : ""
                  }`}
                >
                  <Icon size={22} />
                </span>
                <span
                  className={`text-xs ${active ? "font-semibold" : "font-medium"}`}
                >
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
