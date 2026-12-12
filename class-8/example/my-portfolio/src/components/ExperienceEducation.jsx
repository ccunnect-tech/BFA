import { Section } from "./Section";
import { TimelineCard } from "./TimelineCard";

// This component renders work experience and education.
export function ExperienceEducation({ experience, education }) {
  return (
    <>
      <Section id="experience" title="Experience">
        <div className="timeline">
          {/* React topic: Spread props. {...job} passes every field of job as a prop. */}
          {experience.map((job) => (
            <TimelineCard key={`${job.title}-${job.period}`} {...job} />
          ))}
        </div>
      </Section>

      <Section id="education" title="Education">
        <div className="timeline">
          {education.map((school) => (
            <TimelineCard key={`${school.title}-${school.period}`} {...school} />
          ))}
        </div>
      </Section>
    </>
  );
}
