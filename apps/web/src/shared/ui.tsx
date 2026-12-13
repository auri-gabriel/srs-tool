import {
  useId,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { CircleHelp } from 'lucide-react';

export function PageHeader({
  eyebrow,
  title,
  actions,
}: {
  readonly eyebrow: string;
  readonly title: string;
  readonly actions?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {actions && <div className="page-heading-actions">{actions}</div>}
    </div>
  );
}

export function ActionButton({
  variant = 'primary',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  readonly variant?: 'primary' | 'secondary' | 'danger';
}) {
  return (
    <button
      {...props}
      className={[
        'action-button',
        variant === 'primary' ? '' : variant,
        props.className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
}

export function FieldLabel({
  label,
  help,
  closeLabel,
}: {
  readonly label: string;
  readonly help: string;
  readonly closeLabel: string;
}) {
  return (
    <span className="field-label">
      {label}
      <FieldHelpButton label={label} help={help} closeLabel={closeLabel} />
    </span>
  );
}

export function FieldHelpButton({
  label,
  help,
  closeLabel,
}: {
  readonly label: string;
  readonly help: string;
  readonly closeLabel: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        className="field-help"
        aria-label={`${label}: ${help}`}
        onClick={() => setIsOpen(true)}
      >
        <CircleHelp size={15} strokeWidth={2} aria-hidden="true" />
      </button>
      {isOpen &&
        createPortal(
          <div
            className="dialog-backdrop"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setIsOpen(false);
            }}
          >
            <section
              className="panel field-help-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
            >
              <p className="eyebrow">{label}</p>
              <h2 id={titleId}>{label}</h2>
              <div className="field-help-content">
                {help.split('\n\n').map((paragraph, index) => (
                  <p key={`${titleId}-${index}`}>{paragraph}</p>
                ))}
              </div>
              <div className="dialog-actions">
                <ActionButton
                  variant="secondary"
                  onClick={() => setIsOpen(false)}
                  autoFocus
                >
                  {closeLabel}
                </ActionButton>
              </div>
            </section>
          </div>,
          document.body,
        )}
    </>
  );
}
