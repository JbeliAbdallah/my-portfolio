import AdminForm from "@/components/admin/AdminForm";
import FileField from "@/components/admin/FileField";
import PageHeader from "@/components/admin/PageHeader";
import { TextArea, TextField } from "@/components/admin/fields";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { saveSiteSettings } from "./actions";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  await requireAdmin();

  const settings = await prisma.siteSettings.findFirst();

  return (
    <>
      <PageHeader
        title="Settings"
        description="The name, description and icons of your website."
      />
      <AdminForm action={saveSiteSettings} submitLabel="Save settings">
        <TextField
          label="Site name"
          name="siteName"
          required
          maxLength={100}
          defaultValue={settings?.siteName}
          hint="Shown in the browser tab, the menu and the footer."
        />
        <TextArea
          label="Site description"
          name="siteDescription"
          rows={3}
          maxLength={500}
          defaultValue={settings?.siteDescription ?? ""}
          hint="Used by Google and in shared links. One or two sentences are enough."
        />
        <FileField
          label="Logo"
          name="logo"
          current={settings?.logoUrl}
          hint="Shown on a dark square in the menu."
        />
        <FileField
          label="Browser tab icon"
          name="favicon"
          current={settings?.faviconUrl}
          hint="A square picture."
        />
      </AdminForm>
    </>
  );
}
