"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  FaArrowRightFromBracket,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { logout } from "@/app/admin/(dashboard)/logout/actions";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { navigation } from "./navigation";

type SidebarProps = {
  siteName: string;
  logoUrl: string | null;
  unreadMessages: number;
};

const itemStyle =
  "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 font-medium transition-colors";

export default function Sidebar({
  siteName,
  logoUrl,
  unreadMessages,
}: SidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === href : pathname.startsWith(href);

  return (
    <aside
      className="sticky top-0 z-40 border-b border-line bg-surface lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-b-0"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className="flex h-18 items-center gap-3 px-4 lg:px-5">
        <Link
          href="/admin"
          onClick={() => setOpen(false)}
          className="flex min-w-0 flex-1 items-center gap-3"
        >
          {logoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoUrl}
              alt=""
              className="h-10 w-10 shrink-0 rounded-lg bg-night object-contain"
            />
          )}
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-bold">{siteName}</span>
            <span className="text-sm text-muted">Admin</span>
          </span>
        </Link>
        <ThemeToggle />
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="admin-menu"
          className="min-h-11 rounded-lg border border-line px-4 font-medium lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="admin-menu"
        className={`${open ? "flex" : "hidden"} max-h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto px-3 pb-5 lg:flex lg:max-h-none lg:flex-1`}
      >
        <nav aria-label="Admin" className="flex-1 space-y-5 py-2">
          {navigation.map((group) => (
            <div key={group.title}>
              <p className="px-3 pb-1 text-sm text-muted">{group.title}</p>
              {group.items.map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`${itemStyle} ${
                    isActive(href)
                      ? "bg-teal text-on-teal"
                      : "hover:bg-paper hover:text-teal"
                  }`}
                >
                  <Icon aria-hidden className="h-4 w-4 shrink-0" />
                  <span className="flex-1">{label}</span>
                  {href === "/admin/messages" && unreadMessages > 0 && (
                    <span
                      className={`min-w-6 rounded-full px-1.5 text-center text-sm font-bold ${isActive(href) ? "bg-on-teal text-teal" : "bg-teal text-on-teal"}`}
                    >
                      {unreadMessages}
                      <span className="sr-only"> unread</span>
                    </span>
                  )}
                </Link>
              ))}
            </div>
          ))}
        </nav>

        <div className="border-t border-line pt-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className={`${itemStyle} hover:bg-paper hover:text-teal`}
          >
            <FaArrowUpRightFromSquare aria-hidden className="h-4 w-4" />
            View website
          </a>
          <form action={logout}>
            <button
              type="submit"
              className={`${itemStyle} text-left hover:bg-paper hover:text-teal`}
            >
              <FaArrowRightFromBracket aria-hidden className="h-4 w-4" />
              Log out
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
