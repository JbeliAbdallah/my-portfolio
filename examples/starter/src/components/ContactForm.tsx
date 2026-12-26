import { sendMessage } from "@/app/contact-actions";

export default function ContactForm() {
  return (
    <form
      id="contact"
      action={sendMessage}
      className="mx-auto grid max-w-4xl gap-4 p-6"
    >
      <h2 className="text-3xl font-bold">Contact me</h2>
      <input name="name" aria-label="Name" required />
      <input name="email" type="email" aria-label="Email" required />
      <textarea name="text" aria-label="Message" required minLength={10} />
      <button>Send</button>
    </form>
  );
}
