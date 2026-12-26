import EntryList from "@/components/admin/EntryList";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { formatDateRange } from "@/lib/date";
import { prisma } from "@/lib/prisma";
import { deleteExperience } from "./actions";

export const metadata = { title: "Experience" };

export default async function ExperiencePage() {
  await requireAdmin();

  const jobs = await prisma.experience.findMany({
    orderBy: [{ order: "asc" }, { startDate: "desc" }],
  });

  return (
    <>
      <PageHeader
        title="Experience"
        description="Your jobs and internships."
        action={{ href: "/admin/experience/new", label: "Add job" }}
      />
      <EntryList
        basePath="/admin/experience"
        empty="No jobs yet. Add your first one."
        entries={jobs.map((job) => ({
          id: job.id,
          title: job.position,
          details: [
            job.company,
            formatDateRange(
              job.startDate,
              job.endDate,
              job.isCurrent || !job.endDate,
            ),
          ],
          isVisible: job.isVisible,
          remove: deleteExperience.bind(null, job.id),
        }))}
      />
    </>
  );
}
