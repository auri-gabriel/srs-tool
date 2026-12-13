import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createProjectDraft } from '@srs/domain';
import './styles.css';

const project = createProjectDraft();

function App() {
  return (
    <main className="shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">SRS authoring workspace</p>
          <h1>{project.title}</h1>
        </div>
        <button type="button">Save draft</button>
      </header>
      <section className="hero" aria-labelledby="welcome-title">
        <p className="eyebrow">Local first · structured requirements</p>
        <h2 id="welcome-title">Build a clear, reviewable specification.</h2>
        <p>
          Create a project, organise sections, and keep requirements traceable
          from stakeholder need to verification.
        </p>
      </section>
      <section className="workspace-grid" aria-label="Workspace overview">
        <article className="card">
          <span className="card-label">Project status</span>
          <strong>Draft</strong>
          <p>Start with project scope and stakeholders.</p>
        </article>
        <article className="card">
          <span className="card-label">Requirements</span>
          <strong>0</strong>
          <p>Add requirements after the project context is ready.</p>
        </article>
        <article className="card">
          <span className="card-label">Traceability</span>
          <strong>Not started</strong>
          <p>Links and verification coverage will appear here.</p>
        </article>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
