import React from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {title: 'Um lugar para cada lista', description: 'Separe estudos e projetos. Cadastre tarefas na lista certa e encontre o que precisa fazer.', to: '/docs/guia-do-usuario/primeiros-passos', link: 'Criar a primeira lista', icon: 'lists'},
  {title: 'A ordem está nas suas mãos', description: 'Arraste pela alça ou use as setas. Organize as tarefas dentro da lista e exclua o que não precisa mais.', to: '/docs/guia-do-usuario/primeiros-passos#mudar-a-ordem', link: 'Organizar tarefas', icon: 'order'},
  {title: 'Comportamento que se verifica', description: 'Explore os cenários em português e acompanhe o Chromium testando a interface com Cucumber e Playwright.', to: '/docs/testes/execucao-e-cenarios', link: 'Executar os testes', icon: 'test'},
];

function Icon({type}) {
  return <svg width="38" height="38" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {type === 'lists' ? <><rect x="5" y="7" width="13" height="26" rx="3"/><rect x="23" y="7" width="12" height="26" rx="3"/><path d="M9 14h5M9 20h5M27 14h4M27 20h4M27 26h4"/></> : type === 'order' ? <><path d="M9 8v24m-4-5 4 5 4-5M20 10h15M20 20h11M20 30h15"/></> : <><rect x="5" y="7" width="30" height="26" rx="3"/><path d="M5 14h30M11 10.5h.1M15 10.5h.1M13 23l5 5 10-9"/></>}
  </svg>;
}

export default function HomepageFeatures() {
  return <section className={`container ${styles.features}`} aria-label="Principais recursos do TaskLab">
    {FeatureList.map(feature => <article key={feature.title} className={styles.feature}>
      <div className={styles.icon}><Icon type={feature.icon}/></div>
      <Heading as="h2">{feature.title}</Heading>
      <p>{feature.description}</p>
      <Link to={feature.to}>{feature.link}</Link>
    </article>)}
  </section>;
}
