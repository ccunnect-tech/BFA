// This component renders the footer at the bottom of the page.
export function Footer({ name }) {
  // Plain JavaScript in a component: the year is worked out every time the page loads.
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <p>
          © {year} {name}
        </p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
