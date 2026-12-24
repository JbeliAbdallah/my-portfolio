import { getSocialIcon } from "@/lib/social-icons";

type SocialLinksProps = {
  links: { id: string; platform: string; url: string }[];
};

export default function SocialLinks({ links }: SocialLinksProps) {
  if (links.length === 0) {
    return null;
  }

  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1">
      {links.map((link) => {
        const Icon = getSocialIcon(link.platform);

        return (
          <li key={link.id}>
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-medium transition-colors hover:text-teal"
            >
              <Icon aria-hidden className="h-5 w-5" />
              {link.platform}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
