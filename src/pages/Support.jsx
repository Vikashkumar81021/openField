import { useState } from 'react';
import { Check, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ActionLink, Breadcrumb, PageIntro } from '../components/Shared';
import { faqs, site } from '../data/site';

export function FAQ() {
  const [openItems, setOpenItems] = useState([0]);
  function toggle(index) {
    setOpenItems((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  }
  return (
    <>
      <PageIntro eyebrow="HELP CENTER" title="Frequently asked questions">Find quick answers about the resource library and getting in touch.</PageIntro>
      <div className="shell content-section">
        <Breadcrumb items={[{ label: 'FAQs' }]} />
        <div className="faq-layout">
          <div>
            <div className="eyebrow"><span />COMMON QUESTIONS</div>
            <h2 className="subheading">Answers at a glance</h2>
            <div className="faq-list">
              {faqs.map((faq, index) => {
                const open = openItems.includes(index);
                return (
                  <div className={`faq-item ${open ? 'faq-open' : ''}`} key={faq.question}>
                    <h3>
                      <button type="button" aria-expanded={open} aria-controls={`answer-${index}`} onClick={() => toggle(index)}>
                        {faq.question}<ChevronDown size={20} aria-hidden="true" />
                      </button>
                    </h3>
                    <div id={`answer-${index}`} hidden={!open} className="faq-answer"><p>{faq.answer}</p></div>
                  </div>
                );
              })}
            </div>
          </div>
          <aside className="help-panel">
            <span className="topic-icon tone-sage"><Mail size={23} aria-hidden="true" /></span>
            <h2>Need more help?</h2>
            <p>Prepare an inquiry if your question needs a personal response.</p>
            <ActionLink to="/contact">Contact us</ActionLink>
          </aside>
        </div>
      </div>
    </>
  );
}

export function Contact() {
  const [draft, setDraft] = useState('');
  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Resource center inquiry from ${form.get('name')}`;
    const body = `Name: ${form.get('name')}\nReply email: ${form.get('email')}\n\n${form.get('message')}`;
    setDraft(`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  }
  return (
    <>
      <PageIntro eyebrow="GET IN TOUCH" title="Contact us">Use the contact details or prepare an email inquiry to the center.</PageIntro>
      <div className="shell content-section">
        <Breadcrumb items={[{ label: 'Contact us' }]} />
        <div className="contact-layout">
          <aside className="contact-details">
            <div className="eyebrow"><span />CONTACT DETAILS</div>
            <h2 className="subheading">Reach the center</h2>
            {site.isSample && <p className="notice">Sample details are shown here. Replace them with approved contact information before use.</p>}
            <div className="contact-detail"><Mail size={20} aria-hidden="true" /><div><strong>Email</strong><a href={`mailto:${site.email}`}>{site.email}</a></div></div>
            {site.phone && <div className="contact-detail"><Phone size={20} aria-hidden="true" /><div><strong>Phone</strong><a href={`tel:${site.phone}`}>{site.phone}</a></div></div>}
            {site.address && <div className="contact-detail"><MapPin size={20} aria-hidden="true" /><div><strong>Address</strong><span>{site.address}</span></div></div>}
            <Link to="/faq" className="text-link">View frequently asked questions</Link>
          </aside>
          <form className="contact-form" onSubmit={handleSubmit} onChange={() => setDraft('')}>
            <h2>Prepare an inquiry</h2>
            <p>Complete the fields to create a draft in your email application.</p>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" autoComplete="name" required maxLength={100} />
            <label htmlFor="contact-email">Your email</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
            <label htmlFor="contact-message">Your message</label>
            <textarea id="contact-message" name="message" rows="5" required minLength={10} maxLength={2000} />
            <p className="form-hint">Please avoid including sensitive personal information.</p>
            <button className="action-link action-primary" type="submit">Prepare email</button>
            {draft && (
              <div className="draft-ready" role="status">
                <Check size={18} aria-hidden="true" />
                <span>Your draft is ready. <a href={draft}>Open email application</a></span>
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}

export function Privacy() {
  return (
    <>
      <PageIntro eyebrow="SITE INFORMATION" title="Privacy policy">A sample privacy notice for this informational website.</PageIntro>
      <div className="shell content-section">
        <Breadcrumb items={[{ label: 'Privacy policy' }]} />
        <article className="reading-column privacy-copy">
          <p className="notice">This is a template. The organization must review and replace it with an approved policy that reflects its actual practices.</p>
          <div className="article-body">
            <section><h2>Information you choose to share</h2><p>The inquiry form prepares an email draft on your device. This sample site does not submit the form to a server. If you send an email, your email provider and the recipient may process its contents.</p></section>
            <section><h2>Browsing this site</h2><p>This sample application does not include analytics, advertising trackers, or account registration. Hosting providers may keep technical logs when the site is hosted.</p></section>
            <section><h2>External services</h2><p>Opening your email application is subject to that application’s privacy practices. Review its settings before sending sensitive information.</p></section>
            <section><h2>Questions</h2><p>For privacy questions, visit the <Link to="/contact">contact page</Link>. The displayed contact address is a placeholder until official details are supplied.</p></section>
          </div>
        </article>
      </div>
    </>
  );
}

export function NotFound() {
  return (
    <div className="shell not-found">
      <div className="eyebrow"><span />PAGE NOT FOUND</div>
      <h1>We couldn’t find that page.</h1>
      <p>Check the address or return to the resource center home.</p>
      <ActionLink to="/">Back to home</ActionLink>
    </div>
  );
}
