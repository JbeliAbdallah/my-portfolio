import AdminForm from "@/components/admin/AdminForm";
import {
  Checkbox,
  DisplayOrder,
  TextArea,
  TextField,
  dateValue,
} from "@/components/admin/fields";
import type { Experience } from "@/generated/prisma/client";
import { createExperience, updateExperience } from "./actions";

/** Used to add a job, and to edit one when it is given. */
export default function ExperienceForm({ job }: { job?: Experience }) {
  return (
    <AdminForm
      action={job ? updateExperience.bind(null, job.id) : createExperience}
      submitLabel={job ? "Save changes" : "Add job"}
      cancelHref="/admin/experience"
    >
      <TextField
        label="Position"
        name="position"
        required
        maxLength={150}
        defaultValue={job?.position}
      />
      <TextField
        label="Company"
        name="company"
        required
        maxLength={150}
        defaultValue={job?.company}
      />
      <TextField
        label="Location"
        name="location"
        maxLength={150}
        defaultValue={job?.location ?? ""}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField
          label="Start date"
          name="startDate"
          type="date"
          required
          defaultValue={dateValue(job?.startDate)}
        />
        <TextField
          label="End date"
          name="endDate"
          type="date"
          defaultValue={dateValue(job?.endDate)}
        />
      </div>
      <Checkbox
        label="I work here now"
        name="isCurrent"
        defaultChecked={job?.isCurrent}
        hint="The website shows “to present” and ignores the end date."
      />
      <TextArea
        label="Description"
        name="description"
        defaultValue={job?.description ?? ""}
        hint="Write one point per line. Each line becomes a bullet."
      />
      <DisplayOrder defaultValue={job?.order} />
      <Checkbox
        label="Show on the website"
        name="isVisible"
        defaultChecked={job?.isVisible ?? true}
      />
    </AdminForm>
  );
}
