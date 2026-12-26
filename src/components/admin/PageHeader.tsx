import Link from "next/link";

type PageHeaderProps = {
  title: string;
  description?: string;
  back?: { href: string; label: string };
  action?: { href: string; label: string };
};

export default function PageHeader({
  title,
  description,
  back,
  action,
}: PageHeaderProps) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {back && (
          <Link href={back.href} className="text-link">
            {back.label}
          </Link>
        )}
        <h1 className="text-3xl font-bold tracking-tight break-words">
          {title}
        </h1>
        {description && <p className="mt-1.5 text-muted">{description}</p>}
      </div>
      {action && (
        <Link href={action.href} className="button-primary">
          {action.label}
        </Link>
      )}
    </header>
  );
}
