export default function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} Dhanya Prabhu · Built with React</p>
      <p className="site-footer__hint">Deployed automatically on every push.</p>
    </footer>
  );
}
