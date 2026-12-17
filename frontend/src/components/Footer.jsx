// src/components/Footer.jsx
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { ui } = useLanguage();

  return (
    <footer className="site-footer">
      <p>{ui.footerPrepared}</p>
      <p className="footer-credit">{ui.footerBuiltBy}</p>
      <a
        href="https://bvltra.com"
        target="_blank"
        rel="noreferrer"
        className="portfolio-btn"
      >
        {ui.footerPortfolio}
      </a>
    </footer>
  );
}