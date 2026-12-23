import { Card } from '../../components/Card';
import { Link } from '../../components/Link';
import { Section } from '../../components/Section';
import { Text } from '../../components/Text';
import styles from './StudioPage.module.css';

export function StudioPage() {
  return (
    <>
      <header className={styles.bar} data-theme="dark">
        <div className={styles.barInner}>
          <Text as="span" variant="system">
            CTRL FREAK
          </Text>
          <nav aria-label="Principal">
            <ul className={styles.links}>
              <li>
                <Link href="#projetos">Projetos</Link>
              </li>
              <li>
                <Link href="#estudio">Estúdio</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <Section
          headingLevel={1}
          theme="dark"
          title="A gente cria o que queria que existisse."
          intro="Somos um estúdio criativo digital independente. Criamos produtos digitais, jogos e experiências interativas."
          layout="row"
        >
          <Link href="#projetos" variant="primary">
            Ver os projetos
          </Link>
          <Link href="#estudio" variant="secondary">
            Conhecer o estúdio
          </Link>
        </Section>

        <Section
          id="projetos"
          title="Três apostas para começar"
          intro="Ainda são ideias em teste. Quando uma delas ficar pronta para jogar, o link aparece aqui."
          layout="grid"
        >
          <Card title="Sapa Quiz" label="Em estudo" tone="affection">
            <Text>Um quiz com humor dos anos 2000 e um resultado com a sua cara.</Text>
          </Card>
          <Card title="Pass the Stroke" label="Em estudo" tone="collection">
            <Text>Desenhos e palpites que passam de mão em mão até virar um álbum.</Text>
          </Card>
          <Card title="Onde Tô?" label="Em estudo">
            <Text>Um lugar, um palpite e uma pista para querer conhecer outro.</Text>
          </Card>
        </Section>

        <Section
          id="estudio"
          title="A internet que a gente amava, com a tecnologia que a gente tem hoje"
        >
          <Text>
            A gente sente falta de quando entrar na internet era uma aventura: descobrir um site
            estranho por acidente, abrir um jogo no navegador e chamar os amigos.
          </Text>
          <Text>
            Por isso a gente desenha, escreve, programa, testa, apaga e começa de novo. Às vezes uma
            brincadeira dura cinco minutos. Às vezes vira um projeto que merece anos de cuidado.
          </Text>
        </Section>
      </main>

      <footer className={styles.bar} data-theme="dark">
        <div className={styles.barInner}>
          <Text variant="system">Ctrl + Create.</Text>
          <Text variant="system">Criatividade fora de controle.</Text>
        </div>
      </footer>
    </>
  );
}
