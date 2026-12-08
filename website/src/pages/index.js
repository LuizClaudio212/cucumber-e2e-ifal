import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import styles from './index.module.css';

function TaskBoard() {
  return (
    <figure className={styles.board} aria-label="Exemplo ilustrativo de organização de tarefas">
      <div className={styles.boardHeader}><span className={styles.boardMark}>T</span><strong>Seu próximo passo, à vista.</strong></div>
      <div className={styles.list}>
        <div className={styles.listHeading}><strong>Documentação</strong><span>3 tarefas</span></div>
        {['Conhecer o TaskLab', 'Criar a primeira lista', 'Explorar os testes'].map((task, index) => (
          <div className={styles.task} key={task}><span aria-hidden="true">⠿</span><span>{task}</span><span className={styles.order} aria-label={`posição ${index + 1}`}>{index + 1}</span></div>
        ))}
        <p>Listas separadas. Tarefas na ordem que você escolher.</p>
      </div>
      <figcaption>Um exemplo do que você pode organizar no TaskLab.</figcaption>
    </figure>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Documentação e guia do usuário" description="Aprenda a usar o TaskLab, entenda sua arquitetura e execute os testes com Cucumber e Playwright.">
      <main>
        <header className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.intro}>
              <p className={styles.context}>Um projeto para aprender fazendo</p>
              <Heading as="h1">Organize suas tarefas.<br />Conheça cada passo.</Heading>
              <p className={styles.tagline}>{siteConfig.tagline}</p>
              <p className={styles.description}>Da primeira lista ao teste automatizado: um guia para usar e entender o TaskLab, nosso quadro de tarefas local.</p>
              <div className={styles.actions}>
                <Link className="button button--primary button--lg" to="/docs/intro">Ler a documentação</Link>
                <Link className={styles.secondary} to="/docs/guia-do-usuario/instalacao">Instalar o TaskLab</Link>
              </div>
              <p className={styles.credit}>Luiz Claudio / Jose Gouveia<br />Sistemas de Informação, IFAL Campus Maceió</p>
            </div>
            <TaskBoard />
          </div>
        </header>
        <HomepageFeatures />
        <section className={`container ${styles.reading}`} aria-labelledby="reading-title">
          <div><Heading as="h2" id="reading-title">Do uso à implementação</Heading><p>Comece pelo guia do usuário. Quando quiser ir além, siga o caminho de uma tarefa pela interface, API e testes.</p></div>
          <Link className="button button--outline button--primary" to="/docs/arquitetura/visao-geral">Entender a arquitetura</Link>
        </section>
      </main>
    </Layout>
  );
}
