"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  navigation: readonly (readonly [string, string])[];
};

export default function AdminNav({ navigation }: Props) {
  const pathname = usePathname();

  return (
    <nav className="mt-8 space-y-1">
      {navigation.map(([label, href]) => {
        const active = pathname === href;

        return (
          <Link
            key={href}
            href={href}
            className={`block rounded-lg px-3 py-2 text-sm transition ${
              active
                ? "bg-[#3B82F6] font-medium text-white"
                : "text-[#9BA8AB] hover:bg-[#253745] hover:text-[#CCD0CF]"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
