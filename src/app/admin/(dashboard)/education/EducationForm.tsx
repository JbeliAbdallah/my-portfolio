import AdminForm from "@/components/admin/AdminForm";
import {
  Checkbox,
  DisplayOrder,
  TextArea,
  TextField,
  dateValue,
} from "@/components/admin/fields";
import type { Education } from "@/generated/prisma/client";
import { createEducation, updateEducation } from "./actions";

/** Used to add an entry, and to edit one when it is given. */
export default function EducationForm({ item }: { item?: Education }) {
  return (
    <AdminForm
      action={item ? updateEducation.bind(null, item.id) : createEducation}
      submitLabel={item ? "Save changes" : "Add education"}
      cancelHref="/admin/education"
    >
      <TextField
        label="Degree"
        name="degree"
        required
        maxLength={150}
        defaultValue={item?.degree}
      />
      <TextField
        label="Field of study"
        name="field"
        maxLength={150}
        defaultValue={item?.field ?? ""}
      />
      <TextField
        label="School"
        name="institution"
        required
        maxLength={150}
        defaultValue={item?.institution}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          label="Start date"
          name="startDate"
          type="date"
          defaultValue={dateValue(item?.startDate)}
        />
        <TextField
          label="End date"
          name="endDate"
          type="date"
          defaultValue={dateValue(item?.endDate)}
        />
      </div>
      <TextArea
        label="Description"
        name="description"
        defaultValue={item?.description ?? ""}
      />
      <DisplayOrder defaultValue={item?.order} />
      <Checkbox
        label="Show on the website"
        name="isVisible"
        defaultChecked={item?.isVisible ?? true}
      />
    </AdminForm>
  );
}
