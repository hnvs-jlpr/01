import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const DOC_PATH = '/docs/tutorial-basics/control_charts';

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const heroSrc = useBaseUrl('/img/hero.png');
  return (
    <Layout title={siteConfig.title} description="My documentation site">
      <header
        className={styles.hero}
        style={{
          backgroundImage: `linear-gradient(rgba(20, 8, 28, 0.55), rgba(20, 8, 28, 0.55)), url(${heroSrc})`,
        }}>
        <div className={`container ${styles.heroInner}`}>
          <h1 className={styles.title}>{siteConfig.title}</h1>
          <p className={styles.subtitle}>{siteConfig.tagline}</p>
          <div className={styles.buttons}>
            <Link className="button button--primary button--lg" to={DOC_PATH}>
              Get started
            </Link>
            <Link
              className={`button button--outline button--lg ${styles.outlineButton}`}
              href="https://sites.google.com/view/index0110/">
              Other
            </Link>
          </div>
        </div>
      </header>
    </Layout>
  );
}