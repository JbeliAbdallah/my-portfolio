import Section from "./Section";

type CoursesProps = {
  courses: {
    id: string;
    title: string;
    description: string;
    imageUrl: string | null;
    courseUrl: string | null;
  }[];
};

export default function Courses({ courses }: CoursesProps) {
  if (courses.length === 0) {
    return null;
  }

  return (
    <Section id="courses" title="Courses">
      <div className="grid gap-10 sm:grid-cols-2">
        {courses.map((course) => (
          <article key={course.id} className="reveal">
            {course.imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={course.imageUrl}
                alt=""
                loading="lazy"
                className="mb-5 aspect-video w-full rounded-xl border border-line object-cover"
              />
            )}
            <h3 className="text-xl font-bold">{course.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">
              {course.description}
            </p>
            {course.courseUrl && (
              <a
                href={course.courseUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View course: ${course.title}`}
                className="button-secondary mt-5"
              >
                View course
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
