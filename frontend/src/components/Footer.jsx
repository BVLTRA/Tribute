import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

export default function Footer() {
  const { ui } = useLanguage();

  return (
    <footer className="site-footer">
      <p className="site-footer__prepared">{ui.footerPrepared}</p>
      <p className="site-footer__credit">{ui.footerBuiltBy}</p>

      <div className="site-footer__rule" aria-hidden="true" />

      <div className="site-footer__bottom">
        <span className="site-footer__copy">© 2026 BVLTRA</span>

        <a
          href="https://bvltra.com"
          target="_blank"
          rel="noreferrer"
          className="site-footer__link"
        >
          <span>{ui.footerPortfolio}</span>
          <ArrowRight className="site-footer__arrow" size={16} strokeWidth={1.6} />
        </a>
      </div>
    </footer>
  );
}