import { Section } from "./Section";

// This component renders the skills list.
export function Skills({ skills }) {
  return (
    // React topic: children. The <ul> below becomes Section's `children`.
    <Section id="skills" title="Skills">
      <ul className="skills-list">
        {/* React topic: Lists. Each skill is a string, so the string itself is a unique key. */}
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </Section>
  );
}
