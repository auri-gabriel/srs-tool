import type { ButtonHTMLAttributes, ReactNode } from 'react';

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
      className={[variant === 'primary' ? '' : variant, props.className]
        .filter(Boolean)
        .join(' ')}
    />
  );
}
