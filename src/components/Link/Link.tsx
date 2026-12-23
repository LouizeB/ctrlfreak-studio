import type { ComponentPropsWithRef } from 'react';
import buttonStyles from '../Button/Button.module.css';
import styles from './Link.module.css';

export interface LinkProps extends Omit<ComponentPropsWithRef<'a'>, 'href' | 'target'> {
  /** Endereço de destino. */
  href: string;
  /** `text` fica no meio de uma frase. `primary` e `secondary` têm cara de botão. */
  variant?: 'text' | 'primary' | 'secondary';
  /** Abre em outra aba e avisa a pessoa. */
  external?: boolean;
}

export function Link({
  variant = 'text',
  external = false,
  className,
  rel,
  children,
  ...props
}: LinkProps) {
  const classes = [
    ...(variant === 'text' ? [styles.link] : [buttonStyles.button, buttonStyles[variant]]),
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <a
      className={classes}
      target={external ? '_blank' : undefined}
      rel={external ? ['noopener', rel].filter(Boolean).join(' ') : rel}
      {...props}
    >
      {children}
      {external && (
        <>
          <span className={styles.icon} aria-hidden="true">
            ↗
          </span>
          <span className={styles.hidden}> (abre em outra aba)</span>
        </>
      )}
    </a>
  );
}
