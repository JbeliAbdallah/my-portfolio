import AdminForm from "@/components/admin/AdminForm";
import FileField from "@/components/admin/FileField";
import TitleAndSlug from "@/components/admin/TitleAndSlug";
import { Checkbox, TextArea, TextField } from "@/components/admin/fields";
import type { Project } from "@/generated/prisma/client";
import { createProject, updateProject } from "./actions";

/** Used to add a project, and to edit one when it is given. */
export default function ProjectForm({ project }: { project?: Project }) {
  return (
    <AdminForm
      action={project ? updateProject.bind(null, project.id) : createProject}
      submitLabel={project ? "Save changes" : "Add project"}
      cancelHref="/admin/projects"
    >
      <TitleAndSlug title={project?.title} slug={project?.slug} />
      <TextArea
        label="Description"
        name="description"
        required
        defaultValue={project?.description}
        hint="The first line is shown larger. Start a new line for each extra paragraph."
      />
      <FileField
        label="Picture"
        name="image"
        current={project?.imageUrl}
        hint="A wide screenshot looks best."
      />
      <TextField
        label="Technologies"
        name="technologies"
        defaultValue={project?.technologies.join(", ")}
        placeholder="Next.js, TypeScript, PostgreSQL"
        hint="Separate them with commas."
      />
      <TextField
        label="Live site"
        name="liveUrl"
        type="url"
        defaultValue={project?.liveUrl ?? ""}
        placeholder="https://"
      />
      <TextField
        label="Code"
        name="githubUrl"
        type="url"
        defaultValue={project?.githubUrl ?? ""}
        placeholder="https://github.com/"
      />
      <div>
        <Checkbox
          label="Featured"
          name="featured"
          defaultChecked={project?.featured}
          hint="Shown before the other projects."
        />
        <Checkbox
          label="Show on the website"
          name="isVisible"
          defaultChecked={project?.isVisible ?? true}
        />
      </div>
    </AdminForm>
  );
}
