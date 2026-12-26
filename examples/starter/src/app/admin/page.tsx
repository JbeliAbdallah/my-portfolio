import { requireAdmin } from "@/lib/auth";
import { addProject } from "./actions";

export default async function AdminPage() {
  await requireAdmin();

  return (
    <form action={addProject} className="mx-auto grid max-w-xl gap-4 p-6">
      <h1 className="text-3xl font-bold">Add a project</h1>
      <input name="title" aria-label="Title" required minLength={2} />
      <textarea
        name="description"
        aria-label="Description"
        required
        minLength={10}
      />
      <button>Save</button>
    </form>
  );
}
