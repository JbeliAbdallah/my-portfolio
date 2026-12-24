import { availability } from "@/content/recruiter";
import SocialLinks from "./SocialLinks";

type FooterProps = {
  siteName: string;
  email: string | null;
  links: { href: string; label: string }[];
  socialLinks: { id: string; platform: string; url: string }[];
};

export default function Footer({
  siteName,
  email,
  links,
  socialLinks,
}: FooterProps) {
  return (
    <footer className="border-t border-line px-5 pt-12 pb-24 sm:px-8 sm:pb-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1.3fr]">
          <div>
            <p className="text-xl font-bold">{siteName}</p>
            <p className="mt-2 text-muted">{availability}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-6">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center font-medium transition-colors hover:text-teal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            {email && (
              <a href={`mailto:${email}`} className="text-link break-all">
                {email}
              </a>
            )}
            <SocialLinks links={socialLinks} />
          </div>
        </div>

        <p className="mt-10 text-muted">
          © {new Date().getFullYear()} {siteName}
        </p>
      </div>
    </footer>
  );
}
