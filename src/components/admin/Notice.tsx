"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

const notices: Record<string, string> = {
  created: "Added. It is saved in your portfolio.",
  updated: "Your changes are saved.",
  saved: "Your changes are saved.",
  deleted: "Deleted.",
  unread: "Marked as unread.",
  failed: "That did not work. Please try again.",
};

/** Confirms the last action. It reads ?notice= and then cleans the address. */
function NoticeMessage() {
  const pathname = usePathname();
  const code = useSearchParams().get("notice");
  const [shown, setShown] = useState<{ code: string; page: string } | null>(
    null,
  );

  if (code && (shown?.code !== code || shown.page !== pathname)) {
    setShown({ code, page: pathname });
  }

  useEffect(() => {
    if (code) window.history.replaceState(null, "", pathname);
  }, [code, pathname]);

  const text = shown?.page === pathname ? notices[shown.code] : undefined;

  return (
    <div role="status">
      {text && (
        <p
          className={`mb-6 flex items-center justify-between gap-4 rounded-lg border bg-surface py-1.5 pr-1.5 pl-4 font-medium ${shown?.code === "failed" ? "border-danger text-danger" : "border-teal"}`}
        >
          {text}
          <button
            type="button"
            onClick={() => setShown(null)}
            className="min-h-11 rounded-lg px-3 text-muted hover:text-ink"
          >
            Close
          </button>
        </p>
      )}
    </div>
  );
}

export default function Notice() {
  return (
    <Suspense>
      <NoticeMessage />
    </Suspense>
  );
}
