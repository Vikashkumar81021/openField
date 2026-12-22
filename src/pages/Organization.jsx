import { ArrowRight, CheckCircle2, Eye, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumb, PageIntro, TopicIcon } from '../components/Shared';
import { services, site } from '../data/site';
import { ContactBanner } from './Home';

export function About() {
  return (
    <>
      <PageIntro eyebrow="THE ORGANIZATION" title="About us">Learn about the purpose and approach behind the resource center.</PageIntro>
      <div className="shell content-section">
        <Breadcrumb items={[{ label: 'About us' }]} />
        <section className="about-layout">
          <div className="about-copy">
            <div className="eyebrow"><span />OUR PURPOSE</div>
            <h2>Information with a clear direction</h2>
            <p>{site.name} is an illustrative resource center concept designed to make practical information easier to find and understand.</p>
            <p>Its sample approach brings guidance, learning resources, and common questions together in one accessible place.</p>
            <div className="objective">
              <CheckCircle2 size={21} aria-hidden="true" />
              <span>Our example objective is to help visitors identify a useful next step.</span>
            </div>
          </div>
          <figure className="about-figure">
            <img src="/images/reading-room.webp" alt="Illustrative reading room with shared tables and daylight" width="1536" height="1024" loading="lazy" />
            <figcaption>Illustrative setting</figcaption>
          </figure>
        </section>
        <section className="values-grid" aria-label="Vision and mission">
          <div className="value-card">
            <span className="topic-icon tone-sage"><Eye size={24} aria-hidden="true" /></span>
            <h2>Our vision</h2>
            <p>A future where useful information is easy to discover and understand.</p>
          </div>
          <div className="value-card">
            <span className="topic-icon tone-peach"><Target size={24} aria-hidden="true" /></span>
            <h2>Our mission</h2>
            <p>Present practical guidance in a clear, welcoming, and accessible format.</p>
          </div>
        </section>
      </div>
    </>
  );
}

export function Services() {
  return (
    <>
      <PageIntro eyebrow="WHAT WE OFFER" title="Services & support">Explore the sample ways a resource center can help visitors find information and guidance.</PageIntro>
      <div className="shell content-section">
        <Breadcrumb items={[{ label: 'Services' }]} />
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span />SERVICE OVERVIEW</div>
            <h2>Ways to get started</h2>
          </div>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <span className={`topic-icon tone-${service.tone}`}><TopicIcon name={service.icon} size={26} /></span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Link className="text-link" to={`/information?category=${service.category}`}>Explore related guides <ArrowRight size={17} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
        <ContactBanner />
      </div>
    </>
  );
}
