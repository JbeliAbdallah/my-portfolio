import { formatDateRange } from "@/lib/date";
import Section from "./Section";

type EducationProps = {
  education: {
    id: string;
    institution: string;
    degree: string;
    field: string | null;
    description: string | null;
    startDate: Date | null;
    endDate: Date | null;
  }[];
};

export default function Education({ education }: EducationProps) {
  if (education.length === 0) {
    return null;
  }

  return (
    <Section id="education" title="Education">
      <ol className="space-y-10">
        {education.map((item) => (
          <li key={item.id} className="reveal">
            <h3 className="text-xl font-bold sm:text-2xl">
              {item.degree}
              {item.field && `, ${item.field}`}
            </h3>
            <p className="mt-1 font-medium text-teal">{item.institution}</p>
            <p className="mt-1 text-muted">
              {formatDateRange(
                item.startDate,
                item.endDate,
                Boolean(item.startDate) && !item.endDate,
              )}
            </p>
            {item.description && (
              <p className="mt-4 max-w-2xl leading-relaxed whitespace-pre-line">
                {item.description}
              </p>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
