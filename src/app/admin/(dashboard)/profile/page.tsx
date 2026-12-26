import AdminForm from "@/components/admin/AdminForm";
import FileField from "@/components/admin/FileField";
import PageHeader from "@/components/admin/PageHeader";
import { TextArea, TextField } from "@/components/admin/fields";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { saveProfile } from "./actions";

export const metadata = { title: "Profile" };

export default async function ProfilePage() {
  await requireAdmin();

  const profile = await prisma.profile.findFirst();

  return (
    <>
      <PageHeader
        title="Profile"
        description="The first things a recruiter sees."
      />
      <AdminForm action={saveProfile} submitLabel="Save profile">
        <TextField
          label="Full name"
          name="fullName"
          required
          maxLength={100}
          defaultValue={profile?.fullName}
        />
        <TextField
          label="Headline"
          name="headline"
          maxLength={150}
          defaultValue={profile?.headline ?? ""}
          placeholder="Full-stack web developer"
        />
        <TextArea
          label="Bio"
          name="bio"
          defaultValue={profile?.bio ?? ""}
          hint="The first paragraph is shown at the top of the page. The others go in “About me”."
        />
        <TextField
          label="Location"
          name="location"
          maxLength={100}
          defaultValue={profile?.location ?? ""}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          defaultValue={profile?.email ?? ""}
          hint="Visitors can see this address. Contact form messages go to CONTACT_EMAIL, which is set in Vercel."
        />
        <TextField
          label="Phone"
          name="phone"
          type="tel"
          maxLength={30}
          defaultValue={profile?.phone ?? ""}
          hint="Only for you. It is not shown on the website."
        />
        <FileField
          label="Photo"
          name="avatar"
          current={profile?.avatarUrl}
          hint="Head and shoulders, at least 800 pixels wide."
        />
        <FileField
          label="CV"
          name="cv"
          kind="pdf"
          current={profile?.cvUrl}
          hint="Opens from the “View my CV” button."
        />
      </AdminForm>
    </>
  );
}
