import { sendContactMessage } from "@/app/contact-actions";
import ContactAlert from "./ContactAlert";
import ContactSubmitButton from "./ContactSubmitButton";
import SocialLinks from "./SocialLinks";

type ContactProps = {
  email: string | null;
  socialLinks: { id: string; platform: string; url: string }[];
  contactSuccess?: string;
  contactError?: string;
};

export default function Contact({
  email,
  socialLinks,
  contactSuccess,
  contactError,
}: ContactProps) {
  return (
    <section id="contact" className="bg-map px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <h2 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Hiring a developer? Write to me.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Tell me about the role and your team.
          </p>

          {email && (
            <a
              href={`mailto:${email}`}
              className="mt-8 inline-block text-lg font-semibold break-all text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal sm:text-xl"
            >
              {email}
            </a>
          )}

          <div className="mt-4">
            <SocialLinks links={socialLinks} />
          </div>
        </div>

        <div>
          {contactSuccess === "true" && (
            <ContactAlert
              type="success"
              message="Thanks, your message was sent."
            />
          )}
          {contactError && (
            <ContactAlert
              type="error"
              message={
                contactError === "server"
                  ? "Your message was not sent because of a problem on this site. Please use the email address on this page."
                  : "Your message was not sent. Check your email address and write at least 10 characters."
              }
            />
          )}

          <form action={sendContactMessage} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" autoComplete="name" max={100} />
              <Field
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
              />
            </div>
            <Field label="Subject" name="subject" max={200} />
            <div>
              <label htmlFor="message" className="mb-2 block font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                minLength={10}
                maxLength={5000}
                className="field"
              />
            </div>
            <div hidden>
              <label htmlFor="website">Leave this empty</label>
              <input
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <ContactSubmitButton />
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  max,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  max?: number;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required
        minLength={2}
        maxLength={max}
        className="field"
      />
    </div>
  );
}
