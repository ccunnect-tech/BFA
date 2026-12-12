import { FiDownload } from "react-icons/fi";

// This component renders the introduction and the resume download button.
// React topic: Props with destructuring: { name, headline, ... } takes the values out by name.
export function Hero({ name, headline, introduction, image, resumeFile }) {
  // Plain JavaScript inside a component: work out the first letter for the fallback picture.
  const initial = name.charAt(0).toUpperCase();

  return (
    <section className="hero section-shell" id="top">
      <div className="hero-portrait">
        {/* React topic: Conditional rendering. Photo if we have one, otherwise the initial. */}
        {image ? (
          <img src={image} alt={`Portrait of ${name}`} />
        ) : (
          <span aria-hidden="true">{initial}</span>
        )}
      </div>
      <div className="hero-copy">
        <p className="eyebrow">Portfolio</p>
        {/* React topic: JSX. { } shows a JavaScript value as text. */}
        <h1>{name}</h1>
        <p className="headline">{headline}</p>
        <p className="introduction">{introduction}</p>
        {/* React topic: Static files. resumeFile is "/data/resume.pdf", served from the public/ folder. */}
        <a className="primary-button" href={resumeFile} download>
          <FiDownload aria-hidden="true" />
          Download Resume
        </a>
      </div>
    </section>
  );
}
