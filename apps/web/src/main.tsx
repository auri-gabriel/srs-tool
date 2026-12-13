import { StrictMode, useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  createProjectDraft,
  createRevision,
  nextRequirementId,
  serializeMarkdown,
  validateProject,
  type Project,
  type Requirement,
  type RequirementStatus,
  type RequirementType,
  type VerificationMethod,
} from '@srs/domain';
import './styles.css';

const storageKey = 'srs-authoring-project-v1';
const blankRequirement = (project: Project): Requirement => ({
  id: nextRequirementId(project.requirements),
  title: '',
  statement: '',
  type: 'functional',
  rationale: '',
  source: '',
  priority: 'must',
  status: 'draft',
  acceptanceCriteria: '',
  needIds: [],
  relatedRequirementIds: [],
});

function App() {
  const [project, setProject] = useState<Project>(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? (JSON.parse(saved) as Project) : createProjectDraft();
  });
  const [view, setView] = useState<
    'overview' | 'requirements' | 'traceability' | 'revisions'
  >('overview');
  const [selectedId, setSelectedId] = useState<string>();
  const [message, setMessage] = useState('Changes are saved in this browser.');
  const findings = useMemo(() => validateProject(project), [project]);
  const selected =
    project.requirements.find(({ id }) => id === selectedId) ??
    project.requirements[0];
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(project));
  }, [project]);
  const updateProject = (changes: Partial<Project>) =>
    setProject((current) => ({ ...current, ...changes }));
  const updateRequirement = (changes: Partial<Requirement>) => {
    if (!selected) return;
    setProject((current) => ({
      ...current,
      requirements: current.requirements.map((item) =>
        item.id === selected.id ? { ...item, ...changes } : item,
      ),
    }));
  };
  const addRequirement = () => {
    const requirement = blankRequirement(project);
    setProject((current) => ({
      ...current,
      requirements: [...current.requirements, requirement],
    }));
    setSelectedId(requirement.id);
    setView('requirements');
  };
  const addNeed = () => {
    const id = `NEED-${String(project.needs.length + 1).padStart(3, '0')}`;
    updateProject({
      needs: [
        ...project.needs,
        { id, statement: 'New stakeholder need', source: '' },
      ],
    });
  };
  const download = (content: string, filename: string, type: string) => {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };
  const saveRevision = () => {
    const revision = createRevision(
      project,
      `Revision ${project.revisions.length + 1}`,
    );
    updateProject({ revisions: [...project.revisions, revision] });
    setMessage(`Saved ${revision.label}.`);
    setView('revisions');
  };
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">SRS authoring workspace</p>
          <h1>{project.title || 'Untitled SRS project'}</h1>
        </div>
        <div className="top-actions">
          <button
            className="secondary"
            onClick={() =>
              download(
                serializeMarkdown(project),
                'srs-specification.md',
                'text/markdown',
              )
            }
          >
            Export Markdown
          </button>
          <button onClick={saveRevision}>Save revision</button>
        </div>
      </header>
      <div className="layout">
        <aside className="sidebar" aria-label="Document navigation">
          <p className="sidebar-title">Document</p>
          {(
            ['overview', 'requirements', 'traceability', 'revisions'] as const
          ).map((item) => (
            <button
              key={item}
              className={view === item ? 'nav-item active' : 'nav-item'}
              onClick={() => setView(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
              {item === 'requirements' && (
                <span>{project.requirements.length}</span>
              )}
              {item === 'traceability' && <span>{findings.length}</span>}
            </button>
          ))}
          <div className="sidebar-footer">
            <strong>
              {findings.length ? `${findings.length} findings` : 'No findings'}
            </strong>
            <small>{message}</small>
          </div>
        </aside>
        <main className="content">
          {view === 'overview' && (
            <Overview
              project={project}
              updateProject={updateProject}
              addNeed={addNeed}
            />
          )}
          {view === 'requirements' && (
            <Requirements
              project={project}
              selected={selected}
              select={setSelectedId}
              add={addRequirement}
              update={updateRequirement}
            />
          )}
          {view === 'traceability' && (
            <Traceability project={project} findings={findings} />
          )}
          {view === 'revisions' && (
            <Revisions project={project} download={download} />
          )}
        </main>
      </div>
    </div>
  );
}

function Overview({
  project,
  updateProject,
  addNeed,
}: {
  project: Project;
  updateProject: (changes: Partial<Project>) => void;
  addNeed: () => void;
}) {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Project context</p>
          <h2>Start with a clear project frame.</h2>
        </div>
        <span className="status-pill">Local draft</span>
      </div>
      <section className="panel form-grid">
        <label>
          Project title
          <input
            value={project.title}
            onChange={(event) => updateProject({ title: event.target.value })}
          />
        </label>
        <label>
          Scope
          <textarea
            rows={4}
            value={project.scope}
            onChange={(event) => updateProject({ scope: event.target.value })}
            placeholder="State what this specification covers and excludes."
          />
        </label>
        <label>
          Stakeholders
          <textarea
            rows={4}
            value={project.stakeholders.join('\n')}
            onChange={(event) =>
              updateProject({
                stakeholders: event.target.value
                  .split('\n')
                  .map((item) => item.trim())
                  .filter(Boolean),
              })
            }
            placeholder="One stakeholder per line"
          />
        </label>
        <label>
          Glossary
          <textarea
            rows={4}
            value={project.glossary.join('\n')}
            onChange={(event) =>
              updateProject({
                glossary: event.target.value
                  .split('\n')
                  .map((item) => item.trim())
                  .filter(Boolean),
              })
            }
            placeholder="Term — definition, one per line"
          />
        </label>
      </section>
      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Traceability inputs</p>
            <h3>Stakeholder needs</h3>
          </div>
          <button className="secondary" onClick={addNeed}>
            Add need
          </button>
        </div>
        {project.needs.length === 0 ? (
          <p className="muted">
            Add the user or business needs that requirements must satisfy.
          </p>
        ) : (
          project.needs.map((need, index) => (
            <div className="inline-row" key={need.id}>
              <strong>{need.id}</strong>
              <input
                aria-label={`Need ${index + 1} statement`}
                value={need.statement}
                onChange={(event) =>
                  updateProject({
                    needs: project.needs.map((item) =>
                      item.id === need.id
                        ? { ...item, statement: event.target.value }
                        : item,
                    ),
                  })
                }
              />
              <input
                aria-label={`Need ${index + 1} source`}
                value={need.source}
                placeholder="Source"
                onChange={(event) =>
                  updateProject({
                    needs: project.needs.map((item) =>
                      item.id === need.id
                        ? { ...item, source: event.target.value }
                        : item,
                    ),
                  })
                }
              />
            </div>
          ))
        )}
      </section>
    </>
  );
}

function Requirements({
  project,
  selected,
  select,
  add,
  update,
}: {
  project: Project;
  selected?: Requirement;
  select: (id: string) => void;
  add: () => void;
  update: (changes: Partial<Requirement>) => void;
}) {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Requirement register</p>
          <h2>Write requirements that can be verified.</h2>
        </div>
        <button onClick={add}>Add requirement</button>
      </div>
      <div className="requirements-layout">
        <section className="requirement-list" aria-label="Requirements">
          {project.requirements.length === 0 ? (
            <p className="muted">No requirements yet.</p>
          ) : (
            project.requirements.map((item) => (
              <button
                className={
                  selected?.id === item.id
                    ? 'requirement-row selected'
                    : 'requirement-row'
                }
                key={item.id}
                onClick={() => select(item.id)}
              >
                <strong>{item.id}</strong>
                <span>{item.title || 'Untitled requirement'}</span>
                <small>{item.status}</small>
              </button>
            ))
          )}
        </section>
        {selected ? (
          <RequirementForm
            requirement={selected}
            project={project}
            update={update}
          />
        ) : (
          <section className="panel empty-state">
            <h3>Select a requirement</h3>
            <p>Add your first requirement to begin traceable authoring.</p>
          </section>
        )}
      </div>
    </>
  );
}

function RequirementForm({
  requirement,
  project,
  update,
}: {
  requirement: Requirement;
  project: Project;
  update: (changes: Partial<Requirement>) => void;
}) {
  return (
    <section className="panel requirement-form">
      <div className="form-heading">
        <div>
          <p className="eyebrow">{requirement.id}</p>
          <h3>Requirement details</h3>
        </div>
        <span className="status-pill">{requirement.status}</span>
      </div>
      <label>
        Title
        <input
          value={requirement.title}
          onChange={(event) => update({ title: event.target.value })}
        />
      </label>
      <label>
        Statement
        <textarea
          rows={5}
          value={requirement.statement}
          onChange={(event) => update({ statement: event.target.value })}
          placeholder="Use one clear, testable obligation."
        />
      </label>
      <div className="two-col">
        <label>
          Type
          <select
            value={requirement.type}
            onChange={(event) =>
              update({ type: event.target.value as RequirementType })
            }
          >
            <option value="functional">Functional</option>
            <option value="quality">Quality</option>
            <option value="constraint">Constraint</option>
          </select>
        </label>
        <label>
          Priority
          <select
            value={requirement.priority}
            onChange={(event) =>
              update({
                priority: event.target.value as Requirement['priority'],
              })
            }
          >
            <option value="must">Must</option>
            <option value="should">Should</option>
            <option value="could">Could</option>
          </select>
        </label>
        <label>
          Status
          <select
            value={requirement.status}
            onChange={(event) =>
              update({ status: event.target.value as RequirementStatus })
            }
          >
            <option value="draft">Draft</option>
            <option value="review">Review</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </label>
        <label>
          Verification
          <select
            value={requirement.verificationMethod ?? ''}
            onChange={(event) =>
              update({
                verificationMethod: (event.target.value || undefined) as
                  VerificationMethod | undefined,
              })
            }
          >
            <option value="">Select method</option>
            <option value="test">Test</option>
            <option value="inspection">Inspection</option>
            <option value="analysis">Analysis</option>
            <option value="demonstration">Demonstration</option>
          </select>
        </label>
      </div>
      <label>
        Source
        <input
          value={requirement.source}
          onChange={(event) => update({ source: event.target.value })}
          placeholder="Stakeholder, contract, decision, or reference"
        />
      </label>
      <label>
        Acceptance criteria
        <textarea
          rows={3}
          value={requirement.acceptanceCriteria}
          onChange={(event) =>
            update({ acceptanceCriteria: event.target.value })
          }
        />
      </label>
      <label>
        Rationale
        <textarea
          rows={2}
          value={requirement.rationale}
          onChange={(event) => update({ rationale: event.target.value })}
        />
      </label>
      <label>
        Stakeholder needs
        <select
          multiple
          value={requirement.needIds}
          onChange={(event) =>
            update({
              needIds: [...event.target.selectedOptions].map(
                (option) => option.value,
              ),
            })
          }
        >
          {project.needs.map((need) => (
            <option key={need.id} value={need.id}>
              {need.id} — {need.statement}
            </option>
          ))}
        </select>
      </label>
      <p className="help-text">
        Use Ctrl or Command plus click to select multiple needs.
      </p>
    </section>
  );
}

function Traceability({
  project,
  findings,
}: {
  project: Project;
  findings: ReturnType<typeof validateProject>;
}) {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Quality and coverage</p>
          <h2>Review the evidence behind the document.</h2>
        </div>
      </div>
      <section className="panel">
        <div className="section-heading">
          <div>
            <h3>Validation findings</h3>
            <p className="muted">
              Automated checks support review. They do not prove standards
              conformance.
            </p>
          </div>
        </div>
        {findings.length === 0 ? (
          <p className="success">All current deterministic checks pass.</p>
        ) : (
          <div className="findings">
            {findings.map((finding) => (
              <article
                className={`finding ${finding.severity}`}
                key={finding.id}
              >
                <strong>{finding.severity}</strong>
                <div>
                  <b>{finding.message}</b>
                  <p>
                    {finding.location} · {finding.suggestion}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      <section className="panel">
        <h3>Traceability matrix</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Requirement</th>
                <th>Needs</th>
                <th>Verification</th>
                <th>Coverage</th>
              </tr>
            </thead>
            <tbody>
              {project.requirements.map((item) => (
                <tr key={item.id}>
                  <th>{item.id}</th>
                  <td>{item.needIds.join(', ') || 'Missing'}</td>
                  <td>{item.verificationMethod ?? 'Missing'}</td>
                  <td>
                    {item.needIds.length > 0 && item.verificationMethod
                      ? 'Covered'
                      : 'Incomplete'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function Revisions({
  project,
  download,
}: {
  project: Project;
  download: (content: string, filename: string, type: string) => void;
}) {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Immutable snapshots</p>
          <h2>Export a saved document state.</h2>
        </div>
      </div>
      <section className="panel">
        {project.revisions.length === 0 ? (
          <p className="muted">
            Save a revision from the top bar after you complete a review pass.
          </p>
        ) : (
          project.revisions.map((revision) => (
            <div className="revision-row" key={revision.id}>
              <div>
                <strong>{revision.label}</strong>
                <small>{new Date(revision.createdAt).toLocaleString()}</small>
              </div>
              <button
                className="secondary"
                onClick={() =>
                  download(
                    revision.markdown,
                    `${revision.id}.md`,
                    'text/markdown',
                  )
                }
              >
                Download Markdown
              </button>
            </div>
          ))
        )}
      </section>
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
