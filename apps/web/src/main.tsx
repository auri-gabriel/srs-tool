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
  type ReviewDecision,
  type VerificationMethod,
  type VerificationStatus,
} from '@srs/domain';
import './styles.css';

const storageKey = 'srs-authoring-project-v1';
const blankRequirement = (project: Project): Requirement => ({
  internalId: crypto.randomUUID(),
  id: nextRequirementId(project.requirements),
  title: '',
  statement: '',
  type: 'functional',
  rationale: '',
  source: '',
  priority: 'must',
  status: 'draft',
  acceptanceCriteria: '',
  verificationRecordIds: [],
  needIds: [],
  relatedRequirementIds: [],
});

function loadProject(): Project {
  const fallback = createProjectDraft();
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(storageKey) ?? 'null',
    );
    if (!value || typeof value !== 'object') return fallback;
    const saved = value as Partial<Project>;
    if (
      typeof saved.title !== 'string' ||
      !Array.isArray(saved.sections) ||
      !Array.isArray(saved.requirements)
    )
      return fallback;
    return {
      ...fallback,
      ...saved,
      archived: saved.archived === true,
      needs: Array.isArray(saved.needs) ? saved.needs : [],
      verificationRecords: Array.isArray(saved.verificationRecords)
        ? saved.verificationRecords
        : [],
      reviewDecisions: Array.isArray(saved.reviewDecisions)
        ? saved.reviewDecisions
        : [],
      waivers: Array.isArray(saved.waivers) ? saved.waivers : [],
      revisions: Array.isArray(saved.revisions) ? saved.revisions : [],
      requirements: saved.requirements.map((requirement) => ({
        internalId: requirement.internalId ?? `internal-${requirement.id}`,
        ...requirement,
        verificationRecordIds: Array.isArray(requirement.verificationRecordIds)
          ? requirement.verificationRecordIds
          : [],
      })),
    };
  } catch {
    return fallback;
  }
}

function App() {
  const [project, setProject] = useState<Project>(loadProject);
  const [view, setView] = useState<
    'overview' | 'requirements' | 'traceability' | 'reviews' | 'revisions'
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
  const addVerificationRecord = () => {
    const record = {
      id: `VER-${String(project.verificationRecords.length + 1).padStart(3, '0')}`,
      title: 'New verification record',
      method: 'test' as const,
      evidence: '',
      status: 'planned' as const,
    };
    updateProject({
      verificationRecords: [...project.verificationRecords, record],
    });
  };
  const addReviewDecision = () => {
    const decision = {
      id: `REVIEW-${String(project.reviewDecisions.length + 1).padStart(3, '0')}`,
      reviewer: '',
      decision: 'needs-change' as const,
      rationale: '',
      createdAt: new Date().toISOString(),
    };
    updateProject({ reviewDecisions: [...project.reviewDecisions, decision] });
  };
  const addWaiver = (ruleId: string, location: string) => {
    if (
      project.waivers.some(
        (item) => item.ruleId === ruleId && item.location === location,
      )
    )
      return;
    updateProject({
      waivers: [
        ...project.waivers,
        {
          id: `WAIVER-${String(project.waivers.length + 1).padStart(3, '0')}`,
          ruleId,
          location,
          rationale: 'Accepted by human review.',
        },
      ],
    });
    setMessage(`Waived ${ruleId} at ${location}.`);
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
            [
              'overview',
              'requirements',
              'traceability',
              'reviews',
              'revisions',
            ] as const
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
              {item === 'reviews' && (
                <span>{project.reviewDecisions.length}</span>
              )}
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
            <Traceability
              project={project}
              findings={findings}
              updateProject={updateProject}
              addVerificationRecord={addVerificationRecord}
              addWaiver={addWaiver}
            />
          )}
          {view === 'reviews' && (
            <Reviews
              project={project}
              updateProject={updateProject}
              addReviewDecision={addReviewDecision}
            />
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
      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Document profile</p>
            <h3>Ordered sections</h3>
          </div>
        </div>
        <div className="section-list">
          {[...project.sections]
            .sort((a, b) => a.order - b.order)
            .map((section, index) => (
              <div className="section-editor" key={section.id}>
                <strong>{index + 1}</strong>
                <input
                  aria-label={`Section ${index + 1} title`}
                  value={section.title}
                  onChange={(event) =>
                    updateProject({
                      sections: project.sections.map((item) =>
                        item.id === section.id
                          ? { ...item, title: event.target.value }
                          : item,
                      ),
                    })
                  }
                />
                <textarea
                  aria-label={`Section ${index + 1} description`}
                  rows={2}
                  value={section.description}
                  placeholder="Section purpose or content"
                  onChange={(event) =>
                    updateProject({
                      sections: project.sections.map((item) =>
                        item.id === section.id
                          ? { ...item, description: event.target.value }
                          : item,
                      ),
                    })
                  }
                />
              </div>
            ))}
        </div>
        <button
          className="secondary"
          onClick={() =>
            updateProject({
              sections: [
                ...project.sections,
                {
                  id: `section-${project.sections.length + 1}`,
                  title: 'New section',
                  description: '',
                  order: project.sections.length + 1,
                },
              ],
            })
          }
        >
          Add section
        </button>
      </section>
      <section className="panel archive-panel">
        <div>
          <p className="eyebrow">Project lifecycle</p>
          <h3>{project.archived ? 'Archived project' : 'Active project'}</h3>
          <p className="muted">
            Archived projects remain available for export and review.
          </p>
        </div>
        <button
          className="secondary"
          onClick={() => updateProject({ archived: !project.archived })}
        >
          {project.archived ? 'Restore project' : 'Archive project'}
        </button>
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
      <label>
        Related requirements
        <select
          multiple
          value={requirement.relatedRequirementIds}
          onChange={(event) =>
            update({
              relatedRequirementIds: [...event.target.selectedOptions].map(
                (option) => option.value,
              ),
            })
          }
        >
          {project.requirements
            .filter((item) => item.id !== requirement.id)
            .map((item) => (
              <option key={item.id} value={item.id}>
                {item.id} — {item.title || 'Untitled requirement'}
              </option>
            ))}
        </select>
      </label>
      <label>
        Verification records
        <select
          multiple
          value={requirement.verificationRecordIds}
          onChange={(event) =>
            update({
              verificationRecordIds: [...event.target.selectedOptions].map(
                (option) => option.value,
              ),
            })
          }
        >
          {project.verificationRecords.map((record) => (
            <option key={record.id} value={record.id}>
              {record.id} — {record.title}
            </option>
          ))}
        </select>
      </label>
    </section>
  );
}

function Traceability({
  project,
  findings,
  updateProject,
  addVerificationRecord,
  addWaiver,
}: {
  project: Project;
  findings: ReturnType<typeof validateProject>;
  updateProject: (changes: Partial<Project>) => void;
  addVerificationRecord: () => void;
  addWaiver: (ruleId: string, location: string) => void;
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
                    {finding.ruleId} v{finding.ruleVersion} · {finding.location}{' '}
                    · {finding.suggestion}
                  </p>
                </div>
                {!finding.waived && (
                  <button
                    className="small-button secondary"
                    onClick={() => addWaiver(finding.ruleId, finding.location)}
                  >
                    Record waiver
                  </button>
                )}
                {finding.waived && <span className="waived-label">Waived</span>}
              </article>
            ))}
          </div>
        )}
      </section>
      <section className="panel">
        <div className="section-heading">
          <div>
            <h3>Verification records</h3>
            <p className="muted">
              Keep evidence separate from the requirement statement.
            </p>
          </div>
          <button className="secondary" onClick={addVerificationRecord}>
            Add record
          </button>
        </div>
        {project.verificationRecords.length === 0 ? (
          <p className="muted">No verification records yet.</p>
        ) : (
          project.verificationRecords.map((record, index) => (
            <div className="verification-row" key={record.id}>
              <strong>{record.id}</strong>
              <input
                aria-label={`Verification ${index + 1} title`}
                value={record.title}
                onChange={(event) =>
                  updateProject({
                    verificationRecords: project.verificationRecords.map(
                      (item) =>
                        item.id === record.id
                          ? { ...item, title: event.target.value }
                          : item,
                    ),
                  })
                }
              />
              <select
                aria-label={`Verification ${index + 1} method`}
                value={record.method}
                onChange={(event) =>
                  updateProject({
                    verificationRecords: project.verificationRecords.map(
                      (item) =>
                        item.id === record.id
                          ? {
                              ...item,
                              method: event.target.value as VerificationMethod,
                            }
                          : item,
                    ),
                  })
                }
              >
                <option value="test">Test</option>
                <option value="inspection">Inspection</option>
                <option value="analysis">Analysis</option>
                <option value="demonstration">Demonstration</option>
              </select>
              <select
                aria-label={`Verification ${index + 1} status`}
                value={record.status}
                onChange={(event) =>
                  updateProject({
                    verificationRecords: project.verificationRecords.map(
                      (item) =>
                        item.id === record.id
                          ? {
                              ...item,
                              status: event.target.value as VerificationStatus,
                            }
                          : item,
                    ),
                  })
                }
              >
                <option value="planned">Planned</option>
                <option value="passed">Passed</option>
                <option value="failed">Failed</option>
                <option value="blocked">Blocked</option>
              </select>
            </div>
          ))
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

function Reviews({
  project,
  updateProject,
  addReviewDecision,
}: {
  project: Project;
  updateProject: (changes: Partial<Project>) => void;
  addReviewDecision: () => void;
}) {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Human review</p>
          <h2>Record decisions and their evidence.</h2>
        </div>
        <button onClick={addReviewDecision}>Add review decision</button>
      </div>
      <section className="panel">
        <p className="muted">
          Automated findings and human decisions are separate records. A waiver
          records an accepted exception; it does not remove the original
          finding.
        </p>
        {project.reviewDecisions.length === 0 ? (
          <p className="muted">No review decisions recorded.</p>
        ) : (
          project.reviewDecisions.map((review, index) => (
            <div className="review-row" key={review.id}>
              <strong>{review.id}</strong>
              <input
                aria-label={`Reviewer ${index + 1}`}
                value={review.reviewer}
                placeholder="Reviewer"
                onChange={(event) =>
                  updateProject({
                    reviewDecisions: project.reviewDecisions.map((item) =>
                      item.id === review.id
                        ? { ...item, reviewer: event.target.value }
                        : item,
                    ),
                  })
                }
              />
              <select
                aria-label={`Review target ${index + 1}`}
                value={review.requirementId ?? ''}
                onChange={(event) =>
                  updateProject({
                    reviewDecisions: project.reviewDecisions.map((item) =>
                      item.id === review.id
                        ? {
                            ...item,
                            requirementId: event.target.value || undefined,
                          }
                        : item,
                    ),
                  })
                }
              >
                <option value="">Project</option>
                {project.requirements.map((requirement) => (
                  <option key={requirement.id} value={requirement.id}>
                    {requirement.id}
                  </option>
                ))}
              </select>
              <select
                aria-label={`Decision ${index + 1}`}
                value={review.decision}
                onChange={(event) =>
                  updateProject({
                    reviewDecisions: project.reviewDecisions.map((item) =>
                      item.id === review.id
                        ? {
                            ...item,
                            decision: event.target
                              .value as ReviewDecision['decision'],
                          }
                        : item,
                    ),
                  })
                }
              >
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
                <option value="needs-change">Needs change</option>
              </select>
              <textarea
                aria-label={`Rationale ${index + 1}`}
                rows={2}
                value={review.rationale}
                placeholder="Rationale"
                onChange={(event) =>
                  updateProject({
                    reviewDecisions: project.reviewDecisions.map((item) =>
                      item.id === review.id
                        ? { ...item, rationale: event.target.value }
                        : item,
                    ),
                  })
                }
              />
            </div>
          ))
        )}
      </section>
      <section className="panel">
        <h3>Rule waivers</h3>
        {project.waivers.length === 0 ? (
          <p className="muted">No rule waivers recorded.</p>
        ) : (
          project.waivers.map((waiver, index) => (
            <div className="waiver-row" key={waiver.id}>
              <strong>{waiver.ruleId}</strong>
              <span>{waiver.location}</span>
              <input
                aria-label={`Waiver ${index + 1} rationale`}
                value={waiver.rationale}
                onChange={(event) =>
                  updateProject({
                    waivers: project.waivers.map((item) =>
                      item.id === waiver.id
                        ? { ...item, rationale: event.target.value }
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
