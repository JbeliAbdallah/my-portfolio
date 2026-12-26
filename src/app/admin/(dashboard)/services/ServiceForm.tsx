import AdminForm from "@/components/admin/AdminForm";
import {
  Checkbox,
  DisplayOrder,
  TextArea,
  TextField,
} from "@/components/admin/fields";
import type { Service } from "@/generated/prisma/client";
import { createService, updateService } from "./actions";

/** Used to add a service, and to edit one when it is given. */
export default function ServiceForm({ service }: { service?: Service }) {
  return (
    <AdminForm
      action={service ? updateService.bind(null, service.id) : createService}
      submitLabel={service ? "Save changes" : "Add service"}
      cancelHref="/admin/services"
    >
      <TextField
        label="Title"
        name="title"
        required
        maxLength={100}
        defaultValue={service?.title}
      />
      <TextArea
        label="Description"
        name="description"
        required
        defaultValue={service?.description}
      />
      <DisplayOrder defaultValue={service?.order} />
      <Checkbox
        label="Show on the website"
        name="isVisible"
        defaultChecked={service?.isVisible ?? true}
      />
    </AdminForm>
  );
}
