// This component is the frame every page section shares: a heading and some content.
// React topic: children. Whatever you write BETWEEN <Section> and </Section>
// arrives here as the `children` prop.
// React topic: Default props. `note = ""` is used when no note is passed.
export function Section({ id, title, note = "", children }) {
  return (
    <section className="section-shell" id={id}>
      <div className="section-heading">
        <h2>{title}</h2>
        {/* React topic: Conditional rendering with &&: show the note only if there is one. */}
        {note && <p className="section-note">{note}</p>}
      </div>
      {children}
    </section>
  );
}
