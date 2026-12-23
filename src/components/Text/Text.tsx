import type { HTMLAttributes } from 'react';
import styles from './Text.module.css';

const defaultElement = {
  display: 'h1',
  title: 'h2',
  body: 'p',
  caption: 'p',
  system: 'p',
} as const;

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Aparência do texto. */
  variant?: keyof typeof defaultElement;
  /** Significado do texto na página. Troque quando a aparência não bater com o nível do título. */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export function Text({ variant = 'body', as, className, ...props }: TextProps) {
  const Element = as ?? defaultElement[variant];
  const classes = [styles.text, styles[variant], className].filter(Boolean).join(' ');
  return <Element className={classes} {...props} />;
}
