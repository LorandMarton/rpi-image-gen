const fs = require('fs/promises');
const path = require('path');

function trimSlashes(value) {
  return String(value || '').replace(/^\/+|\/+$/g, '');
}

function joinUrl(...parts) {
  const cleanParts = parts
    .map((part) => trimSlashes(part))
    .filter(Boolean);

  return `/${cleanParts.join('/')}/`.replace(/\/+/g, '/');
}

function extractTitle(html, fallback) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? match[1].replace(/\s+/g, ' ').trim() : fallback;
}

function legacyDocsRouteForHtmlRel(relPath, baseUrl) {
  const normalized = relPath.replace(/\\/g, '/');

  // Do not create aliases like:
  // /docs/index.html/
  // /docs/layer/index.html/
  //
  // They conflict with Docusaurus source-doc routes like:
  // /docs/
  // /docs/layer/
  if (normalized === 'index.html' || normalized.endsWith('/index.html')) {
    return null;
  }

  return joinUrl(baseUrl, 'docs', normalized);
}

function aliasRoute(aliasPath, baseUrl) {
  return joinUrl(baseUrl, aliasPath);
}

function extractBody(html) {
  const match = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const body = match ? match[1] : html;

  return body
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');
}

function routeForHtmlRel(relPath, baseUrl, routeBasePath) {
  let clean = relPath.replace(/\\/g, '/').replace(/\.html$/i, '');

  if (clean === 'index') {
    clean = '';
  } else if (clean.endsWith('/index')) {
    clean = clean.slice(0, -'/index'.length);
  }

  return joinUrl(baseUrl, routeBasePath, clean);
}

function splitHref(href) {
  const match = href.match(/^([^?#]*)([?#].*)?$/);
  return {
    pathname: match ? match[1] : href,
    suffix: match && match[2] ? match[2] : '',
  };
}

function transformHtmlLinks(html, currentRelPath, knownHtmlFiles, baseUrl, routeBasePath) {
  const currentDir = path.posix.dirname(currentRelPath.replace(/\\/g, '/'));

  return html.replace(/\s(href)="([^"]+)"/gi, (full, attr, href) => {
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('#') ||
      href.startsWith('data:')
    ) {
      return full;
    }

    const { pathname, suffix } = splitHref(href);

    if (!pathname.toLowerCase().endsWith('.html')) {
      return full;
    }

    const targetRel = path.posix
      .normalize(path.posix.join(currentDir, pathname))
      .replace(/^\.\//, '');

    if (!knownHtmlFiles.has(targetRel)) {
      return full;
    }

    const newHref = `${routeForHtmlRel(targetRel, baseUrl, routeBasePath)}${suffix}`;
    return ` ${attr}="${newHref}"`;
  });
}

async function collectHtmlFiles(rootDir) {
  const files = [];
  const visitedDirs = new Set();

  async function walk(dir) {
    const realDir = await fs.realpath(dir).catch(() => dir);

    if (visitedDirs.has(realDir)) {
      return;
    }

    visitedDirs.add(realDir);

    const entries = await fs.readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
      const abs = path.join(dir, entry.name);
      const stat = await fs.stat(abs).catch(() => null);

      if (!stat) {
        continue;
      }

      if (stat.isDirectory()) {
        await walk(abs);
      } else if (stat.isFile() && abs.endsWith('.html')) {
        files.push(abs);
      }
    }
  }

  await walk(rootDir);
  return files.sort();
}

module.exports = function upstreamHtmlDocsPlugin(context, options) {
  const baseUrl = context.baseUrl || '/';
  const routeBasePath = trimSlashes(options.routeBasePath || 'html');
  const sourceDir = path.resolve(context.siteDir, options.sourceDir || '../docs');

  return {
    name: 'upstream-html-docs',

    async loadContent() {
      const htmlFiles = await collectHtmlFiles(sourceDir);

      const pages = await Promise.all(
        htmlFiles.map(async (absPath) => {
          const relPath = path.relative(sourceDir, absPath).replace(/\\/g, '/');
          const rawHtml = await fs.readFile(absPath, 'utf8');

          return {
            id: relPath.replace(/[^a-zA-Z0-9_-]/g, '_'),
            relPath,
            title: extractTitle(rawHtml, relPath),
            routePath: routeForHtmlRel(relPath, baseUrl, routeBasePath),
            html: extractBody(rawHtml),
          };
        })
      );

      const knownHtmlFiles = new Set(pages.map((page) => page.relPath));

      return pages.map((page) => ({
        ...page,
        html: transformHtmlLinks(
          page.html,
          page.relPath,
          knownHtmlFiles,
          baseUrl,
          routeBasePath
        ),
      }));
    },

    async contentLoaded({ content, actions }) {
      const { createData, addRoute } = actions;

      const extraAliases = options.extraAliases || {};

      const pageByRelPath = new Map(
        content.map((page) => [page.relPath, page])
      );

      await Promise.all(
        content.map(async (page) => {
          const dataPath = await createData(
            `${page.id}.json`,
            JSON.stringify(page)
          );

          const addPageRoute = (routePath) => {
            addRoute({
              path: routePath,
              component: '@site/src/components/UpstreamHtmlPage',
              exact: true,
              modules: {
                page: dataPath,
              },
            });
          };

          // Canonical themed route:
          // /rpi-image-gen/html/layer/image-base/
          addPageRoute(page.routePath);

          if (options.addLegacyDocsAliases !== false) {
            const legacyRoute = legacyDocsRouteForHtmlRel(page.relPath, context.baseUrl);

            if (legacyRoute) {
              addPageRoute(legacyRoute);
            }
          }

          // Additional compatibility aliases for source-doc links that resolve
          // badly under Docusaurus but worked in the old generated HTML context.
          for (const [alias, targetRelPath] of Object.entries(extraAliases)) {
            if (targetRelPath === page.relPath && pageByRelPath.has(targetRelPath)) {
              addPageRoute(aliasRoute(alias, context.baseUrl));
            }
          }
        })
      );
    },

    getPathsToWatch() {
      return [path.join(sourceDir, '**/*.html')];
    },
  };
};
