import Link from "next/link";
import DeleteButton from "./DeleteButton";

type Entry = {
  id: string;
  title: string;
  details?: (string | null | false | undefined)[];
  /** Pass null to keep the space of a missing picture. */
  image?: string | null;
  isVisible: boolean;
  tag?: string | false;
  remove: () => Promise<void>;
};

type EntryListProps = {
  basePath: string;
  entries: Entry[];
  /** What to show when nothing was added yet. */
  empty: string;
};

export default function EntryList({
  basePath,
  entries,
  empty,
}: EntryListProps) {
  if (entries.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-control p-10 text-center text-muted">
        {empty}
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
      {entries.map((entry) => (
        <li
          key={entry.id}
          className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
        >
          {entry.image !== undefined && (
            <div className="h-16 w-26 shrink-0 overflow-hidden rounded-lg bg-map text-2xl font-bold text-muted">
              {entry.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={entry.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <span
                  aria-hidden
                  className="flex h-full items-center justify-center"
                >
                  {entry.title.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h2 className="font-bold break-words">
              {entry.title}
              {entry.tag && <Badge>{entry.tag}</Badge>}
              {!entry.isVisible && <Badge muted>Hidden</Badge>}
            </h2>
            {entry.details?.filter(Boolean).map((detail) => (
              <p key={String(detail)} className="mt-0.5 truncate text-muted">
                {detail}
              </p>
            ))}
          </div>

          <div className="flex shrink-0 gap-2">
            <Link
              href={`${basePath}/${entry.id}/edit`}
              aria-label={`Edit ${entry.title}`}
              className="button-secondary"
            >
              Edit
            </Link>
            <DeleteButton name={entry.title} action={entry.remove} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Badge({
  children,
  muted = false,
}: {
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <span
      className={`ml-2 inline-block rounded px-2 text-sm font-medium ${muted ? "border border-control text-muted" : "bg-map"}`}
    >
      {children}
    </span>
  );
}
