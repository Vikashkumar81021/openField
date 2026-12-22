import { Search, SlidersHorizontal } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArticleCard, BackLink, Breadcrumb, PageIntro } from '../components/Shared';
import { articles, categories, getCategory } from '../data/site';
import { NotFound } from './Support';

export function Information() {
  const [params, setParams] = useSearchParams();
  const category = getCategory(params.get('category'))?.id || 'all';
  const query = params.get('q') || '';
  const normalizedQuery = query.trim().toLowerCase();
  const results = articles.filter((article) => {
    const matchesCategory = category === 'all' || article.category === category;
    const searchable = [article.title, article.summary, getCategory(article.category)?.title, ...article.sections.map((section) => section.body)].join(' ').toLowerCase();
    return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
  });

  function updateParam(key, value) {
    const next = new URLSearchParams(params);
    if (!value || (key === 'category' && value === 'all')) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: key === 'q' });
  }

  return (
    <>
      <PageIntro eyebrow="RESOURCE LIBRARY" title="Information library">Browse practical guides by topic, or search for a question you have in mind.</PageIntro>
      <div className="shell content-section">
        <Breadcrumb items={[{ label: 'Information' }]} />
        <div className="library-tools">
          <label className="search-field">
            <Search size={20} aria-hidden="true" />
            <span className="sr-only">Search guides</span>
            <input value={query} onChange={(event) => updateParam('q', event.target.value)} placeholder="Search guides and resources" />
          </label>
          <div className="filter-label"><SlidersHorizontal size={17} aria-hidden="true" /> Filter by topic</div>
          <div className="filter-chips" aria-label="Filter by topic">
            {[{ id: 'all', title: 'All topics' }, ...categories].map((item) => (
              <button key={item.id} type="button" aria-pressed={category === item.id} className={category === item.id ? 'selected' : ''} onClick={() => updateParam('category', item.id)}>
                {item.title}
              </button>
            ))}
          </div>
        </div>
        <div className="results-heading">
          <h2>Resource guides</h2>
          <p aria-live="polite">{results.length} {results.length === 1 ? 'guide' : 'guides'} found</p>
        </div>
        {results.length ? (
          <div className="feature-grid library-grid grid">
            {results.map((article) => <ArticleCard key={article.slug} article={article} />)}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No guides found</h3>
            <p>Try a broader search or choose another topic.</p>
            <button className="action-link action-primary" type="button" onClick={() => setParams({})}>Clear filters</button>
          </div>
        )}
      </div>
    </>
  );
}

export function Article() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return <NotFound />;
  const category = getCategory(article.category);
  const related = articles.filter((item) => item.category === article.category && item.slug !== slug);
  return (
    <div className="shell content-section article-page">
      <Breadcrumb items={[{ label: 'Information', to: '/information' }, { label: article.title }]} />
      <article className="reading-column">
        <div className="article-meta">
          <Link className={`category-tag tone-${category.tone}`} to={`/information?category=${category.id}`}>{category.title}</Link>
          <span>{article.readingTime}</span>
        </div>
        <h1>{article.title}</h1>
        <p className="article-lead">{article.summary}</p>
        <div className="article-body">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
        <BackLink to={`/information?category=${category.id}`}>Back to {category.title}</BackLink>
      </article>
      {related.length > 0 && (
        <section className="related-section">
          <h2>Related guides</h2>
          <div className="feature-grid grid">{related.map((item) => <ArticleCard key={item.slug} article={item} />)}</div>
        </section>
      )}
    </div>
  );
}
