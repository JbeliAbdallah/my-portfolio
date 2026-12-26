import AdminForm from "@/components/admin/AdminForm";
import {
  Checkbox,
  DisplayOrder,
  SelectField,
  TextField,
} from "@/components/admin/fields";
import type { SocialLink } from "@/generated/prisma/client";
import { socialPlatforms } from "@/lib/social-icons";
import { createSocialLink, updateSocialLink } from "./actions";

/** Used to add a link, and to edit one when it is given. */
export default function SocialLinkForm({ link }: { link?: SocialLink }) {
  // An older link can use a platform that is not in the list. Keep it.
  const platforms = [
    ...new Set([link?.platform ?? "LinkedIn", ...socialPlatforms]),
  ];

  return (
    <AdminForm
      action={link ? updateSocialLink.bind(null, link.id) : createSocialLink}
      submitLabel={link ? "Save changes" : "Add link"}
      cancelHref="/admin/social-links"
    >
      <SelectField
        label="Platform"
        name="platform"
        required
        defaultValue={link?.platform ?? "LinkedIn"}
        options={platforms.map((name) => ({ value: name, label: name }))}
      />
      <TextField
        label="Link"
        name="url"
        type="url"
        required
        defaultValue={link?.url}
        placeholder="https://"
      />
      <DisplayOrder defaultValue={link?.order} />
      <Checkbox
        label="Show on the website"
        name="isVisible"
        defaultChecked={link?.isVisible ?? true}
      />
    </AdminForm>
  );
}
