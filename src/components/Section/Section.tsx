import { useId, type ComponentPropsWithRef } from 'react';
import { Text } from '../Text';
import styles from './Section.module.css';

export interface SectionProps extends Omit<ComponentPropsWithRef<'section'>, 'title'> {
  /** Título da seção. Também dá nome a ela no leitor de tela. */
  title: string;
  /** Use 1 só na abertura da página. */
  headingLevel?: 1 | 2;
  /** Frase curta abaixo do título. */
  intro?: string;
  /** Organização do conteúdo: um embaixo do outro, lado a lado ou em grade de cartões. */
  layout?: 'stack' | 'row' | 'grid';
  /** Tema da faixa. Sem valor, segue o tema da página. */
  theme?: 'light' | 'dark';
}

export function Section({
  title,
  headingLevel = 2,
  intro,
  layout = 'stack',
  theme,
  className,
  children,
  ...props
}: SectionProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      data-theme={theme}
      className={[styles.section, className].filter(Boolean).join(' ')}
      {...props}
    >
      <div className={styles.inner}>
        <Text
          id={titleId}
          variant={headingLevel === 1 ? 'display' : 'title'}
          as={headingLevel === 1 ? 'h1' : 'h2'}
        >
          {title}
        </Text>
        {intro && <Text>{intro}</Text>}
        {children && <div className={styles[layout]}>{children}</div>}
      </div>
    </section>
  );
}
