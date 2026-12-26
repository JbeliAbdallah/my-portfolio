import EntryList from "@/components/admin/EntryList";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { formatDateRange } from "@/lib/date";
import { prisma } from "@/lib/prisma";
import { deleteEducation } from "./actions";

export const metadata = { title: "Education" };

export default async function EducationPage() {
  await requireAdmin();

  const items = await prisma.education.findMany({
    orderBy: [{ order: "asc" }, { startDate: "desc" }],
  });

  return (
    <>
      <PageHeader
        title="Education"
        description="Your degrees and schools."
        action={{ href: "/admin/education/new", label: "Add education" }}
      />
      <EntryList
        basePath="/admin/education"
        empty="No education yet. Add your first entry."
        entries={items.map((item) => ({
          id: item.id,
          title: item.degree,
          details: [
            item.field,
            item.institution,
            formatDateRange(item.startDate, item.endDate),
          ],
          isVisible: item.isVisible,
          remove: deleteEducation.bind(null, item.id),
        }))}
      />
    </>
  );
}
