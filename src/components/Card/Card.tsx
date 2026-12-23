import type { ComponentPropsWithRef } from 'react';
import { Text } from '../Text';
import styles from './Card.module.css';

export interface CardProps extends Omit<ComponentPropsWithRef<'article'>, 'title'> {
  /** Título do cartão. */
  title: string;
  /** Nível do título na página. */
  headingLevel?: 2 | 3 | 4;
  /** Texto curto da faixa, como a situação do projeto. */
  label: string;
  /** Cor da faixa: neutra, coleções ou afeto. */
  tone?: 'neutral' | 'collection' | 'affection';
}

export function Card({
  title,
  headingLevel = 3,
  label,
  tone = 'neutral',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <article className={[styles.card, className].filter(Boolean).join(' ')} {...props}>
      <Text variant="system" className={[styles.label, styles[tone]].join(' ')}>
        {label}
      </Text>
      <div className={styles.content}>
        <Text variant="title" as={`h${headingLevel}`}>
          {title}
        </Text>
        {children}
      </div>
    </article>
  );
}
