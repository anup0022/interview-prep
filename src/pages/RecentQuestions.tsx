import { useState, useMemo } from 'react';
import { recentQuestions } from '../data/recentQuestions';
import { COMPANY_CATEGORIES, CompanyCategory } from '../data/companyQuestions';

const CATEGORY_LIST: CompanyCategory[] = ['All', 'FAANG', 'Major Tech', 'Fintech'];
const TOPICS = ['All', 'TypeScript', 'DSA', 'System Design', 'Testing', 'Backend', 'Frontend', 'Cloud'];
const DIFFICULTIES = ['all', 'easy', 'medium', 'hard'] as const;

const COMPANY_COLORS: Record<string, string> = {
  // FAANG
  Google: '#4285f4',
  Amazon: '#ff9900',
  Meta: '#1877f2',
  Microsoft: '#00a4ef',
  Apple: '#a2aaad',
  Netflix: '#e50914',
  // Major Tech 1
  Uber: '#000000',
  Stripe: '#635bff',
  Airbnb: '#ff5a5f',
  'Twitter/X': '#1da1f2',
  LinkedIn: '#0a66c2',
  Salesforce: '#00a1e0',
  Adobe: '#ff0000',
  Oracle: '#f80000',
  IBM: '#0530ad',
  Intel: '#0071c5',
  Cisco: '#049fd9',
  VMware: '#607078',
  // Major Tech 2
  Shopify: '#96bf48',
  Spotify: '#1db954',
  Snap: '#fffc00',
  Pinterest: '#e60023',
  Dropbox: '#0061ff',
  Slack: '#4a154b',
  Reddit: '#ff4500',
  Palantir: '#101113',
  Databricks: '#ff3621',
  Snowflake: '#29b5e8',
  Coinbase: '#0052ff',
  'Block/Square': '#3e4348',
  // Fintech
  'Goldman Sachs': '#7399c6',
  'JPMorgan Chase': '#003a70',
  'Morgan Stanley': '#002d62',
  Bloomberg: '#472f92',
  PayPal: '#003087',
  Robinhood: '#00c805',
  Visa: '#1a1f71',
  Mastercard: '#eb001b',
  'Capital One': '#004977',
  Intuit: '#365ebf',
  Plaid: '#111111',
  Brex: '#f46036',
};

export default function RecentQuestions() {
  const [selectedCategory, setSelectedCategory] = useState<CompanyCategory>('All');
  const [selectedCompany, setSelectedCompany] = useState('All');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<typeof DIFFICULTIES[number]>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Derive companies for the selected category
  const companiesInCategory = useMemo(() => {
    if (selectedCategory === 'All') {
      return [...new Set(recentQuestions.map(q => q.company))].sort();
    }
    return COMPANY_CATEGORIES[selectedCategory];
  }, [selectedCategory]);

  const filtered = recentQuestions.filter(q => {
    if (selectedCategory !== 'All' && !COMPANY_CATEGORIES[selectedCategory].includes(q.company)) return false;
    if (selectedCompany !== 'All' && q.company !== selectedCompany) return false;
    if (selectedTopic !== 'All' && q.topic !== selectedTopic) return false;
    if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;
    if (searchQuery && !q.question.toLowerCase().includes(searchQuery.toLowerCase()) && !q.tags.some(t => t.includes(searchQuery.toLowerCase()))) return false;
    return true;
  });

  const stats = {
    total: recentQuestions.length,
    companies: new Set(recentQuestions.map(q => q.company)).size,
    verified: recentQuestions.filter(q => q.verified).length,
  };

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="rq-header animate-in">
        <span className="section-tag">// real interview questions</span>
        <h1 className="rq-title">Recent Interview Questions</h1>
        <p className="rq-subtitle">
          Curated questions from real tech interviews at top companies. Verified by the community.
        </p>
        <div className="rq-stats">
          <div className="rq-stat">
            <span className="rq-stat__num">{stats.total}</span>
            <span className="rq-stat__label">Questions</span>
          </div>
          <div className="rq-stat">
            <span className="rq-stat__num">{stats.companies}</span>
            <span className="rq-stat__label">Companies</span>
          </div>
          <div className="rq-stat">
            <span className="rq-stat__num">{stats.verified}</span>
            <span className="rq-stat__label">Verified</span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="rq-search animate-in animate-in-delay-1">
        <svg className="rq-search__icon" width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2"/>
          <path d="M13 13l3.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          className="rq-search__input"
          placeholder="Search questions, topics, or tags..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button className="rq-search__clear" onClick={() => setSearchQuery('')}>
            &#10005;
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="rq-filters animate-in animate-in-delay-1">
        {/* Category filter */}
        <div className="rq-filter-group">
          <label className="rq-filter-label">Category</label>
          <div className="rq-filter-pills">
            {CATEGORY_LIST.map(cat => (
              <button
                key={cat}
                className={`rq-pill rq-pill--cat ${selectedCategory === cat ? 'rq-pill--active' : ''}`}
                onClick={() => { setSelectedCategory(cat); setSelectedCompany('All'); }}
              >
                {cat}
                {cat !== 'All' && (
                  <span className="rq-pill__count">{COMPANY_CATEGORIES[cat].length}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Company filter */}
        <div className="rq-filter-group">
          <label className="rq-filter-label">Company</label>
          <div className="rq-filter-pills rq-filter-pills--scrollable">
            <button
              className={`rq-pill ${selectedCompany === 'All' ? 'rq-pill--active' : ''}`}
              onClick={() => setSelectedCompany('All')}
            >
              All
            </button>
            {companiesInCategory.map(c => (
              <button
                key={c}
                className={`rq-pill ${selectedCompany === c ? 'rq-pill--active' : ''}`}
                onClick={() => setSelectedCompany(c)}
                style={selectedCompany === c ? { background: COMPANY_COLORS[c] || 'var(--amber)', color: '#fff' } : {}}
              >
                <span className="rq-pill__logo" style={selectedCompany !== c ? { color: COMPANY_COLORS[c] || 'inherit' } : {}}>{recentQuestions.find(q => q.company === c)?.companyLogo}</span>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Topic filter */}
        <div className="rq-filter-group">
          <label className="rq-filter-label">Topic</label>
          <div className="rq-filter-pills">
            {TOPICS.map(t => (
              <button
                key={t}
                className={`rq-pill rq-pill--sm ${selectedTopic === t ? 'rq-pill--active' : ''}`}
                onClick={() => setSelectedTopic(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty filter */}
        <div className="rq-filter-group">
          <label className="rq-filter-label">Difficulty</label>
          <div className="rq-filter-pills">
            {DIFFICULTIES.map(d => (
              <button
                key={d}
                className={`rq-pill rq-pill--sm rq-pill--diff-${d} ${selectedDifficulty === d ? 'rq-pill--active-diff' : ''}`}
                onClick={() => setSelectedDifficulty(d)}
              >
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="rq-results-info animate-in animate-in-delay-2">
        <span>{filtered.length} question{filtered.length !== 1 ? 's' : ''} found</span>
      </div>

      {/* Questions list */}
      <div className="rq-list animate-in animate-in-delay-2">
        {filtered.map((q) => (
          <div key={q.id} className={`rq-card ${expandedId === q.id ? 'rq-card--expanded' : ''}`}>
            <div className="rq-card__header" onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}>
              <div className="rq-card__company">
                <div
                  className="rq-card__logo"
                  style={{ background: COMPANY_COLORS[q.company] || '#666' }}
                >
                  {q.companyLogo}
                </div>
                <div className="rq-card__company-info">
                  <span className="rq-card__company-name">{q.company}</span>
                  <span className="rq-card__role">{q.role}</span>
                </div>
              </div>

              <div className="rq-card__meta-row">
                <span className={`rq-card__diff rq-card__diff--${q.difficulty}`}>{q.difficulty}</span>
                <span className="rq-card__topic">{q.topic}</span>
                <span className="rq-card__date">{q.date}</span>
                {q.verified && <span className="rq-card__verified" title="Verified by community">&#10003;</span>}
              </div>

              <p className="rq-card__question">{q.question}</p>

              <div className="rq-card__tags">
                {q.tags.map(tag => (
                  <span key={tag} className="rq-card__tag">{tag}</span>
                ))}
              </div>

              <span className={`rq-card__expand ${expandedId === q.id ? 'rq-card__expand--open' : ''}`}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </div>

            {expandedId === q.id && (
              <div className="rq-card__answer">
                <div className="rq-card__answer-label">Answer</div>
                <p>{q.answer}</p>
                <div className="rq-card__source">
                  Source: <span>{q.source}</span>
                </div>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="rq-empty">
            <p>No questions match your filters. Try adjusting your search criteria.</p>
          </div>
        )}
      </div>

      <style>{`
        .rq-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          margin-bottom: 8px;
        }
        .rq-subtitle {
          color: var(--text-secondary);
          font-size: 1rem;
          margin-bottom: 24px;
          max-width: 600px;
        }
        .rq-stats {
          display: flex;
          gap: 32px;
          margin-bottom: 8px;
        }
        .rq-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .rq-stat__num {
          font-family: var(--font-mono);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--amber);
        }
        .rq-stat__label {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* Search */
        .rq-search {
          position: relative;
          margin-bottom: 20px;
        }
        .rq-search__icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .rq-search__input {
          width: 100%;
          padding: 14px 44px;
          background: var(--bg-card);
          border: var(--border-subtle);
          border-radius: 12px;
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 0.95rem;
          outline: none;
          transition: all 0.2s;
        }
        .rq-search__input:focus {
          border-color: var(--amber);
          box-shadow: 0 0 0 3px var(--amber-glow);
        }
        .rq-search__input::placeholder {
          color: var(--text-muted);
        }
        .rq-search__clear {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.9rem;
          padding: 4px 8px;
          border-radius: 4px;
        }
        .rq-search__clear:hover {
          color: var(--text-primary);
          background: var(--bg-hover);
        }

        /* Filters */
        .rq-filters {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 24px;
        }
        .rq-filter-group {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }
        .rq-filter-label {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
          min-width: 72px;
          padding-top: 8px;
          flex-shrink: 0;
        }
        .rq-filter-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .rq-filter-pills--scrollable {
          max-height: 120px;
          overflow-y: auto;
          align-content: flex-start;
          scrollbar-width: thin;
          scrollbar-color: rgba(0,0,0,0.15) transparent;
        }
        .rq-filter-pills--scrollable::-webkit-scrollbar {
          width: 4px;
        }
        .rq-filter-pills--scrollable::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.15);
          border-radius: 4px;
        }
        .rq-pill {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 7px 14px;
          border-radius: 20px;
          border: 1px solid rgba(0,0,0,0.08);
          background: var(--bg-card);
          color: var(--text-secondary);
          font-size: 0.82rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: var(--font-body);
        }
        .rq-pill:hover {
          background: var(--bg-elevated);
          border-color: rgba(0,0,0,0.15);
          color: var(--text-primary);
        }
        .rq-pill--active {
          background: var(--amber) !important;
          color: var(--text-on-accent) !important;
          border-color: var(--amber) !important;
          font-weight: 600;
        }
        .rq-pill--sm {
          padding: 5px 12px;
          font-size: 0.78rem;
        }
        .rq-pill__logo {
          font-weight: 700;
          font-size: 0.75rem;
        }
        .rq-pill__count {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          background: rgba(0,0,0,0.06);
          padding: 1px 6px;
          border-radius: 10px;
          margin-left: 2px;
        }
        .rq-pill--active .rq-pill__count {
          background: rgba(255,255,255,0.25);
        }
        .rq-pill--cat {
          font-weight: 600;
        }
        .rq-pill--active-diff {
          font-weight: 600;
        }
        .rq-pill--diff-easy.rq-pill--active-diff {
          background: rgba(74,158,125,0.2);
          color: #4a9e7d;
          border-color: #4a9e7d;
        }
        .rq-pill--diff-medium.rq-pill--active-diff {
          background: rgba(240,165,0,0.2);
          color: #f0a500;
          border-color: #f0a500;
        }
        .rq-pill--diff-hard.rq-pill--active-diff {
          background: rgba(229,84,90,0.2);
          color: #e5545a;
          border-color: #e5545a;
        }
        .rq-pill--diff-all.rq-pill--active-diff {
          background: var(--amber);
          color: var(--text-on-accent);
          border-color: var(--amber);
        }

        /* Results info */
        .rq-results-info {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--text-muted);
          margin-bottom: 16px;
        }

        /* Question cards */
        .rq-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .rq-card {
          background: var(--bg-card);
          border: var(--border-subtle);
          border-radius: 14px;
          overflow: hidden;
          transition: all 0.3s;
        }
        .rq-card:hover {
          border-color: rgba(0,0,0,0.1);
        }
        .rq-card--expanded {
          border-color: rgba(0,0,0,0.12);
          box-shadow: var(--shadow-md);
        }
        .rq-card__header {
          padding: 20px 24px;
          cursor: pointer;
          position: relative;
          transition: background 0.2s;
        }
        .rq-card__header:hover {
          background: var(--bg-elevated);
        }
        .rq-card__company {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }
        .rq-card__logo {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.9rem;
          color: white;
          flex-shrink: 0;
        }
        .rq-card__company-info {
          display: flex;
          flex-direction: column;
        }
        .rq-card__company-name {
          font-weight: 600;
          font-size: 0.95rem;
        }
        .rq-card__role {
          font-size: 0.78rem;
          color: var(--text-muted);
        }
        .rq-card__meta-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
          flex-wrap: wrap;
        }
        .rq-card__diff {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          padding: 3px 8px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 600;
        }
        .rq-card__diff--easy {
          color: #4a9e7d;
          background: rgba(74,158,125,0.15);
        }
        .rq-card__diff--medium {
          color: #f0a500;
          background: rgba(240,165,0,0.15);
        }
        .rq-card__diff--hard {
          color: #e5545a;
          background: rgba(229,84,90,0.15);
        }
        .rq-card__topic {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--text-muted);
          padding: 2px 8px;
          background: rgba(0,0,0,0.04);
          border-radius: 4px;
        }
        .rq-card__date {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--text-muted);
        }
        .rq-card__verified {
          font-size: 0.8rem;
          color: var(--green);
          background: var(--green-glow);
          padding: 1px 6px;
          border-radius: 4px;
          font-weight: 600;
        }
        .rq-card__question {
          font-size: 0.95rem;
          font-weight: 500;
          line-height: 1.6;
          margin-bottom: 10px;
          color: var(--text-primary);
        }
        .rq-card__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .rq-card__tag {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          padding: 2px 8px;
          border-radius: 4px;
          background: rgba(0,0,0,0.04);
          color: var(--text-muted);
          border: 1px solid rgba(0,0,0,0.04);
        }
        .rq-card__expand {
          position: absolute;
          top: 20px;
          right: 20px;
          color: var(--text-muted);
          transition: transform 0.3s;
        }
        .rq-card__expand--open {
          transform: rotate(180deg);
          color: var(--amber);
        }

        /* Answer */
        .rq-card__answer {
          padding: 0 24px 24px;
          border-top: 1px solid rgba(0,0,0,0.04);
          padding-top: 20px;
          animation: fadeIn 0.3s ease-out;
        }
        .rq-card__answer-label {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--green);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }
        .rq-card__answer p {
          font-size: 0.9rem;
          line-height: 1.75;
          color: var(--text-secondary);
        }
        .rq-card__source {
          margin-top: 12px;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--text-muted);
        }
        .rq-card__source span {
          color: var(--text-secondary);
        }

        /* Empty state */
        .rq-empty {
          text-align: center;
          padding: 60px 20px;
          color: var(--text-muted);
          font-size: 0.95rem;
        }

        @media (max-width: 768px) {
          .rq-stats {
            gap: 20px;
          }
          .rq-filter-group {
            flex-direction: column;
            gap: 8px;
          }
          .rq-filter-label {
            padding-top: 0;
          }
          .rq-card__header {
            padding: 16px;
          }
          .rq-card__answer {
            padding: 0 16px 16px;
          }
        }
      `}</style>
    </div>
  );
}
