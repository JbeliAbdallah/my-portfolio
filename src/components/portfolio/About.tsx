import { languages } from "@/content/recruiter";
import Section from "./Section";

type AboutProps = {
  paragraphs: string[];
};

export default function About({ paragraphs }: AboutProps) {
  return (
    <Section id="about" title={paragraphs.length ? "About me" : "Languages"}>
      {paragraphs.length > 0 && (
        <div className="mb-12 max-w-2xl space-y-5 text-lg leading-relaxed">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}

      {paragraphs.length > 0 && (
        <h3 className="text-xl font-bold">Languages</h3>
      )}
      <dl className="mt-4 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
        {languages.map((language) => (
          <div key={language.name}>
            <dt className="text-lg font-semibold">{language.name}</dt>
            <dd className="text-muted">{language.level}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
