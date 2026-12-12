// This component renders the filter buttons above the projects.
// React topic: Passing a function as a prop (lifting state up).
// The chosen filter lives in the PARENT (Projects). This child only shows buttons,
// and calls onSelect(...) to tell the parent what was clicked.
export function TechFilter({ options, selected, onSelect }) {
  return (
    <div className="tech-filter" role="group" aria-label="Filter projects by technology">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={option === selected ? "filter-button is-active" : "filter-button"}
          aria-pressed={option === selected}
          // Arrow function: call onSelect WITH this option, only when clicked.
          // Writing onClick={onSelect(option)} would call it straight away: a common mistake.
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
