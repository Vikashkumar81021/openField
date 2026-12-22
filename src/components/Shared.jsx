import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Compass,
  HeartHandshake, Menu, MessagesSquare, X,
} from 'lucide-react';
import { articles, getCategory, site } from '../data/site';

const icons = {
  compass: Compass,
  heart: HeartHandshake,
  book: BookOpen,
  messages: MessagesSquare,
};

export function TopicIcon({ name, size = 23 }) {
  const Icon = icons[name] || Compass;
  return <Icon size={size} strokeWidth={1.65} aria-hidden="true" />;
}

export function Brand({ light = false }) {
  return (
    <Link to="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label={`${site.name} home`}>
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none">
          <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 33V23a15 15 0 0 1 30 0v10" />
            <path d="M15 33V23a9 9 0 0 1 18 0v10M21 33V23a3 3 0 0 1 6 0v10M9 33h30" />
          </g>
        </svg>
      </span>
      <span className="brand-text">
        <span className="brand-name">{site.name}</span>
        <span className="brand-descriptor">{site.descriptor}</span>
      </span>
    </Link>
  );
}

const navigation = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us' },
  { to: '/information', label: 'Information' },
  { to: '/services', label: 'Services' },
  { to: '/faq', label: 'FAQs' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!menuOpen) return undefined;
    function handleKey(event) {
      if (event.key === 'Escape') setMenuOpen(false);
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner shell flex items-center">
        <Brand />
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation" id="main-navigation">
          {navigation.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)}>
              {label}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            className={`nav-contact mobile-contact ${pathname === '/contact' ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Contact us <ArrowUpRight size={16} aria-hidden="true" />
          </NavLink>
        </nav>
        <Link to="/contact" className="nav-contact desktop-contact">
          Contact us <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <Brand light />
            <p className="footer-intro">A welcoming place to explore information, guidance, and resources.</p>
          </div>
          <div>
            <h2>Explore</h2>
            <Link to="/about">About us</Link>
            <Link to="/information">Information</Link>
            <Link to="/services">Services</Link>
          </div>
          <div>
            <h2>Get in touch</h2>
            <Link to="/faq">FAQs</Link>
            <Link to="/contact">Contact us</Link>
            <Link to="/privacy">Privacy policy</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{site.name} {site.descriptor}</span>
          {site.isSample && <span>Sample organization · Content and contact details are placeholders</span>}
        </div>
      </div>
    </footer>
  );
}

export function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    const titles = {
      '/': 'Home', '/about': 'About us', '/information': 'Information',
      '/services': 'Services', '/faq': 'FAQs', '/contact': 'Contact us', '/privacy': 'Privacy policy',
    };
    const article = pathname.startsWith('/information/')
      ? articles.find((item) => item.slug === pathname.split('/')[2])
      : null;
    const title = titles[pathname] || article?.title || 'Page not found';
    document.title = `${title} | ${site.name} ${site.descriptor}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content = article?.summary || `${title} at ${site.name} ${site.descriptor}. Explore practical information and guidance.`;
    }
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function ActionLink({ to, children, variant = 'primary', className = '' }) {
  return (
    <Link to={to} className={`action-link action-${variant} ${className}`}>
      {children}<ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
    </Link>
  );
}

export function PageIntro({ eyebrow, title, children }) {
  return (
    <section className="page-intro">
      <div className="shell">
        <div className="eyebrow"><span />{eyebrow}</div>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </section>
  );
}

export function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {items.map((item, index) => (
        <span className="crumb-part" key={item.label}>
          <ArrowDownRight size={14} aria-hidden="true" />
          {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current={index === items.length - 1 ? 'page' : undefined}>{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function CategoryCard({ category }) {
  return (
    <Link className="category-card" to={`/information?category=${category.id}`}>
      <span className={`topic-icon tone-${category.tone}`}><TopicIcon name={category.icon} /></span>
      <ArrowUpRight className="card-arrow" size={19} strokeWidth={1.7} aria-hidden="true" />
      <h3>{category.title}</h3>
      <p>{category.description}</p>
    </Link>
  );
}

function ResourceArt({ type }) {
  const lines = Array.from({ length: 9 }, (_, index) => index);
  return (
    <div className={`resource-art art-${type}`} aria-hidden="true">
      <svg viewBox="0 0 420 150" preserveAspectRatio="xMidYMid slice" fill="none">
        {type === 'arches' && lines.map((i) => (
          <path key={i} d={`M ${80 + i * 12} 170 V ${89 + i * 2} A ${90 - i * 8} ${90 - i * 8} 0 0 1 ${260 - i * 4} ${89 + i * 2} V 170`} />
        ))}
        {type === 'leaves' && lines.map((i) => (
          <g key={i}>
            <path d={`M 205 167 Q ${75 + i * 8} ${128 - i * 7} ${100 + i * 8} 17 Q ${205 + i * 4} ${56 + i * 4} 205 167`} />
            <path d={`M 205 167 Q ${335 - i * 8} ${128 - i * 7} ${310 - i * 8} 17 Q ${205 - i * 4} ${56 + i * 4} 205 167`} />
          </g>
        ))}
        {type === 'circles' && lines.map((i) => (
          <g key={i}>
            <circle cx="170" cy="88" r={88 - i * 8} />
            <circle cx="250" cy="88" r={88 - i * 8} />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function ArticleCard({ article, artwork = false }) {
  const category = getCategory(article.category);
  return (
    <Link to={`/information/${article.slug}`} className={`article-card ${artwork ? 'with-art' : ''}`}>
      {artwork && <ResourceArt type={article.art} />}
      <div className="article-card-body">
        <div className="article-meta">
          <span className={`category-tag tone-${category.tone}`}>{category.title}</span>
          <span>{article.readingTime}</span>
        </div>
        <h3>{article.title}</h3>
        <p>{article.summary}</p>
        <span className="text-link">Read guide <ArrowRight size={16} aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

export function BackLink({ to, children }) {
  return <Link to={to} className="back-link"><ArrowLeft size={17} aria-hidden="true" />{children}</Link>;
}
