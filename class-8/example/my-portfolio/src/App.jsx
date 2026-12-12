// React topic: Modules (import). We bring in each component from its own file.
import { Header } from "./components/Header";
import { ScrollProgress } from "./components/ScrollProgress";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { ExperienceEducation } from "./components/ExperienceEducation";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { usePortfolio } from "./hooks/usePortfolio";

// React topic: Components.
// App is the top component: it loads the content once, then puts every section together.
// React topic: Props. App passes each section only the part of the data it needs.
export default function App() {
  // The custom hook fetches public/data/portfolio.json (see src/hooks/usePortfolio.js).
  const { data: portfolio, isLoading, error } = usePortfolio();

  // React topic: Conditional rendering with early returns.
  if (isLoading) {
    return <p className="page-message">Loading portfolio...</p>;
  }

  if (error) {
    return (
      <p className="page-message error-text" role="alert">
        {error}
      </p>
    );
  }

  return (
    // React topic: JSX. A component returns ONE outer element.
    // <> ... </> is a Fragment: a wrapper that adds nothing to the page.
    <>
      <ScrollProgress />
      <Header name={portfolio.name} links={portfolio.navigation} />
      <main>
        <Hero
          name={portfolio.name}
          headline={portfolio.headline}
          introduction={portfolio.introduction}
          image={portfolio.profileImage}
          resumeFile={portfolio.resumeFile}
        />
        <Skills skills={portfolio.skills} />
        <ExperienceEducation
          experience={portfolio.experience}
          education={portfolio.education}
        />
        <Projects projects={portfolio.projects} />
        <Contact links={portfolio.contactLinks} email={portfolio.contactEmail} />
      </main>
      <Footer name={portfolio.name} />
    </>
  );
}
