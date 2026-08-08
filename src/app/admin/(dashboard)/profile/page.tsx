import { prisma } from "@/lib/prisma";
import { saveProfile } from "./actions";
import Input from "@/components/ui/Input";

type Props = {
  searchParams: Promise<{
    saved?: string;
    error?: string;
  }>;
};

export default async function ProfilePage({ searchParams }: Props) {
  const { saved, error } = await searchParams;
  const profile = await prisma.profile.findFirst();

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold text-[#CCD0CF]">Profile</h1>
      <p className="mt-2 text-[#9BA8AB]">
        Manage your public portfolio information.
      </p>

      {saved === "true" && (
        <div className="mt-6 rounded-lg border border-green-800 bg-green-950 p-4 text-green-300">
          Profile saved successfully.
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-300">
          {error}
        </div>
      )}

      <form
        action={saveProfile}
        className="mt-8 space-y-6 rounded-2xl border border-[#4A5C6A]/40 bg-[#11212D] p-6"
      >
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block text-sm text-[#CCD0CF]"
          >
            Full name
          </label>

          <Input
            id="fullName"
            name="fullName"
            label="Full name"
            defaultValue={profile?.fullName}
            required
            placeholder="Your full name"
          />
        </div>

        <div>
          <label
            htmlFor="headline"
            className="mb-2 block text-sm text-[#CCD0CF]"
          >
            Headline
          </label>

          <Input
            id="headline"
            name="headline"
            label="Headline"
            defaultValue={profile?.headline}
            placeholder="Your professional headline"
          />
        </div>

        <div>
          <label htmlFor="bio" className="mb-2 block text-sm text-[#CCD0CF]">
            Bio
          </label>

          <textarea
            id="bio"
            name="bio"
            rows={6}
            defaultValue={profile?.bio ?? ""}
            placeholder="Tell visitors about yourself..."
            className="w-full rounded-xl border border-[#4A5C6A] bg-[#06141B] px-4 py-3 text-[#CCD0CF] outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/30"
          />
        </div>

        <div>
          <label
            htmlFor="location"
            className="mb-2 block text-sm text-[#CCD0CF]"
          >
            Location
          </label>

          <Input
            id="location"
            name="location"
            label="Location"
            defaultValue={profile?.location}
            placeholder="Your location"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm text-[#CCD0CF]">
            Email
          </label>

          <Input
            id="email"
            name="email"
            label="Email"
            type="email"
            defaultValue={profile?.email}
            required
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm text-[#CCD0CF]">
            Phone
          </label>

          <Input
            id="phone"
            name="phone"
            label="Phone"
            defaultValue={profile?.phone}
            placeholder="+216 XX XXX XXX"
          />
        </div>
        <div>
          <label htmlFor="avatar" className="mb-2 block text-sm text-zinc-300">
            Avatar
          </label>

          <input
            id="avatar"
            name="avatar"
            type="file"
            accept="image/*"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3"
          />
        </div>

        <div>
          <label htmlFor="cv" className="mb-2 block text-sm text-zinc-300">
            CV (PDF)
          </label>

          {profile?.cvUrl && (
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-4 block text-sm text-blue-400 hover:underline"
            >
              View current CV
            </a>
          )}

          <input
            id="cv"
            name="cv"
            type="file"
            accept=".pdf,application/pdf"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-[#3B82F6] px-5 py-3 font-medium text-white transition hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
        >
          Save profile
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string | null;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm text-zinc-300">
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue ?? ""}
        className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-zinc-500"
      />
    </div>
  );
}
