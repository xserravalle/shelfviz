import {
  allowsMultiLevel,
  FIXTURE_TYPES,
  type FixtureType,
  formatShelfCode,
} from '@shelfviz/shared';

const PILLARS = [
  {
    title: 'Inventory Management',
    summary:
      'Catalog SKUs, append-only stock ledger, blind and manual cycle counts, and approvals.',
  },
  {
    title: 'Inventory Visualization',
    summary: 'Construct Layout, 2D Blueprint, Isometric 3D, Schematics & QR, and 360° planner.',
  },
  {
    title: 'Insights',
    summary: 'Product Dashboard, Inventory Dashboard (shrink & ABC), and immutable audit exports.',
  },
  {
    title: 'Warehouse',
    summary: 'Warehouse profile, security & sessions, RBAC field redaction, and media policy.',
  },
  {
    title: 'Help',
    summary: 'Guided workflows, fixture taxonomy reference, shelf naming rules, and FAQ.',
  },
] as const;

const FIXTURE_LABELS: Record<FixtureType, string> = {
  stand_alone_rack: 'Stand-Alone Rack',
  stacked_rack: 'Stacked Rack',
  container: 'Container',
  bay: 'Bay',
  pegboard: 'Pegboard',
  cabinet: 'Cabinet',
  custom_fixture: 'Custom Fixture',
};

export function App() {
  const sampleLocation = formatShelfCode('Z1-A01-R01', 1);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <img
              src="/shelfviz_logo_teal.png"
              alt="ShelfViz shell logo"
              className="brand-logo"
              width={38}
              height={38}
            />
            <div>
              <h1 className="brand-title">ShelfViz v0.1 Warehouse Visualizer - Peyton Holland</h1>
              <p className="brand-subtitle">Northgate Distribution Warehouse · Site #104</p>
            </div>
          </div>
          <span className="status-pill">Milestone 0 · Monorepo Ready</span>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <h2>Foundation Scaffolded. Ready for Milestone 1.</h2>
          <p>
            The ShelfViz monorepo is wired end-to-end across <code>@shelfviz/shared</code>,{' '}
            <code>@shelfviz/api</code>, and <code>@shelfviz/web</code>. Next up: PostgreSQL/Drizzle
            schema with Row-Level Security, opaque session auth, and live Warehouse API endpoints.
          </p>
          <div className="hero-actions">
            <a className="btn-primary" href="/prototype/">
              Open Interactive v0.1 Prototype
            </a>
            <span className="hero-note">
              Synthetic warehouse data stored locally in your browser (no backend required).
            </span>
          </div>
        </section>

        <section className="grid" aria-label="ShelfViz product pillars">
          {PILLARS.map((pillar) => (
            <article key={pillar.title} className="card">
              <h3>{pillar.title}</h3>
              <p>{pillar.summary}</p>
            </article>
          ))}
        </section>

        <section className="panel" aria-label="Canonical fixture taxonomy">
          <div className="panel-header">
            <h3>Canonical Fixture Taxonomy</h3>
            <span className="panel-meta">Top-down invariant: S1 = top · e.g. {sampleLocation}</span>
          </div>
          <ul className="fixture-list">
            {FIXTURE_TYPES.map((fixture) => {
              const tierLabel =
                fixture === 'custom_fixture'
                  ? 'optional multi-level'
                  : allowsMultiLevel(fixture)
                    ? 'multi-level'
                    : 'single-level';
              return (
                <li key={fixture} className="fixture-chip">
                  {FIXTURE_LABELS[fixture]}
                  <span>{tierLabel}</span>
                </li>
              );
            })}
          </ul>
        </section>
      </main>

      <footer className="footer">
        ShelfViz · Human-in-the-loop warehouse inventory control &amp; visualization · Built by
        Peyton Holland
      </footer>
    </div>
  );
}
