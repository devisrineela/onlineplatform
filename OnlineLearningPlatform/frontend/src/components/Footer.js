export default function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#/"><span className="brand-mark">L</span><span>learnly<span className="brand-period">.</span></span></a>
      <p>Make room for what’s next.</p>
      <span>© {new Date().getFullYear()} Learnly</span>
    </footer>
  );
}
