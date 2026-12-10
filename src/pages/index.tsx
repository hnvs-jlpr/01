import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const DOC_PATH = '/docs/tutorial-basics/control_charts';

const cards = [
  {title: 'Control Charts', text: 'X-bar, R and S charts with formulas.', to: DOC_PATH},
  {title: 'Capability', text: 'Cp, Cpk, Pp and Ppk explained.', to: DOC_PATH},
];

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description="My documentation site">
      <header className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>{siteConfig.title}</h1>
          <p className={styles.subtitle}>{siteConfig.tagline}</p>
          <div className={styles.buttons}>
            <Link className="button button--primary button--lg" to={DOC_PATH}>
              Get started
            </Link>
            <Link
              className="button button--outline button--primary button--lg"
              href="https://sites.google.com/view/index0110/">
              Other
            </Link>
          </div>
        </div>
      </header>
      <main className="container margin-vert--xl">
        <div className={styles.grid}>
          {cards.map((c) => (
            <Link key={c.title} to={c.to} className={styles.card}>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </Link>
          ))}
        </div>
      </main>
    </Layout>
  );
}