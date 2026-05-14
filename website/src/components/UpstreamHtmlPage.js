import React from 'react';
import Layout from '@theme/Layout';
import styles from './UpstreamHtmlPage.module.css';

export default function UpstreamHtmlPage({ page }) {
  return (
    <Layout title={page.title}>
      <main className="container margin-vert--lg">
        <div className={styles.sourceNote}>
          Upstream-generated HTML from <code>docs/{page.relPath}</code>
        </div>

        <article
          className={styles.upstreamHtml}
          dangerouslySetInnerHTML={{ __html: page.html }}
        />
      </main>
    </Layout>
  );
}
