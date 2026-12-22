import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ActionLink, ArticleCard, CategoryCard } from '../components/Shared';
import { articles, categories, site } from '../data/site';

const MotionDiv = motion.div;

export function ContactBanner() {
  return (
    <section className="contact-banner">
      <div>
        <div className="eyebrow light-eyebrow"><span />GET IN TOUCH</div>
        <h2>Still have a question?</h2>
        <p>Find the next step or prepare an inquiry to the center.</p>
      </div>
      <ActionLink to="/contact" variant="light">Contact us</ActionLink>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner shell grid items-center">
          <MotionDiv
            className="hero-copy"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <div className="eyebrow"><span />INFORMATION & RESOURCES</div>
            <h1>A clearer path to <em>information.</em></h1>
            <p>Welcome to {site.name}. Explore practical guidance, discover resources, and find a starting point that fits your needs.</p>
            <div className="hero-actions">
              <ActionLink to="/information">Explore information</ActionLink>
              <Link to="/about" className="hero-secondary">About the center <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </MotionDiv>
          <figure className="hero-figure">
            <img
              src="/images/resource-center.webp"
              alt="Illustration of a welcoming resource center with a landscaped walkway"
              width="1536"
              height="1024"
              fetchPriority="high"
            />
            <figcaption><ImageIcon size={14} aria-hidden="true" /> Illustrative setting</figcaption>
          </figure>
        </div>
      </section>

      <section className="section topics-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span />BROWSE THE LIBRARY</div>
              <h2>Explore by topic</h2>
              <p>Choose a category to find the information you need.</p>
            </div>
            <Link to="/information" className="text-link section-link">View all information <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="topic-grid grid">
            {categories.map((category) => <CategoryCard key={category.id} category={category} />)}
          </div>
        </div>
      </section>

      <section className="section featured-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <div className="eyebrow"><span />CURATED GUIDES</div>
              <h2>Featured resources</h2>
              <p>Helpful starting points selected from the library.</p>
            </div>
            <Link to="/information" className="text-link section-link">Browse the library <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="feature-grid grid">
            {articles.filter((article) => article.featured).map((article) => <ArticleCard key={article.slug} article={article} artwork />)}
          </div>
        </div>
      </section>
      <div className="shell banner-wrap"><ContactBanner /></div>
    </>
  );
}
