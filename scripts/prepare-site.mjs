import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { Script, createContext } from 'node:vm';
import { parseHTML } from 'linkedom/worker';

const origin = 'https://www.verityproject.xyz';
const text = path => readFileSync(path, 'utf8');
const template = text('index.html');
const site = new Script(text('js/site.js'), { filename: 'js/site.js' });
const research = new Script(text('js/pilot.js'), { filename: 'js/pilot.js' });
const pilotData = new Script(text('assets/adhd-pilot.js'), { filename: 'assets/adhd-pilot.js' });
const pilotPage = new Script(text('js/adhd-pilot-page.js'), { filename: 'js/adhd-pilot-page.js' });
const pilot = '/conditions/adhd/pilot';
const report = '/methodology.pdf';
const hasReport = existsSync('methodology.pdf');

const pages = [
  ['/', 'Women’s Health Research Gaps & Evidence Data', 'Explore female participation and sex-specific reporting across ten conditions, including Verity’s study-level ADHD research audit.'],
  ['/gap-index', 'Women’s Health Research Gap Index', 'Compare research representation, reporting by sex and evidence quality across ten conditions in Verity’s Research Gap Index.'],
  ['/about', 'About Verity’s Research Transparency Project', 'Learn who runs Verity, how the original condition profiles were created and how to report a correction.'],
  ['/methodology', 'How Verity Measures Female Representation', 'Read the revised research methodology, sampling and validation rules, four score components, and definitions for sex-specific reporting.'],
  [pilot, 'Female Representation in ADHD Studies: Pilot Audit', 'Explore the 500-publication ADHD audit, its uncertainty bounds, scoring components and downloadable record-level study ledger.'],
];
const conditionTopics = {
  adhd: ['ADHD Research in Women: Evidence Gaps', 'See how ADHD studies report female participation and analyze outcomes by sex, and explore Verity’s audit.'],
  'heart-disease': ['Women in Cardiovascular Research', 'Explore female enrollment and sex-specific analysis in Verity’s heart disease research profile.'],
  autism: ['Female Representation in Autism Research', 'See Verity’s evidence on female participation and reporting by sex in autism research.'],
  'sleep-apnea': ['Sleep Apnea Research in Women: Evidence Gaps', 'Explore female representation in sleep apnea research, including evidence on presentation and diagnosis.'],
  endometriosis: ['Endometriosis Research: Evidence and Reporting Gaps', 'Explore Verity’s endometriosis profile and why participation metrics need different interpretation for this condition.'],
  pcos: ['PMOS (Formerly PCOS): Research and Evidence Gaps', 'Explore Verity’s evidence profile for PMOS (formerly PCOS), including study reporting and data sources.'],
  depression: ['Depression Research in Women: Evidence Gaps', 'See evidence on female participation and reporting by sex in Verity’s depression research profile.'],
  'iron-deficiency': ['Women in Iron Deficiency Research', 'Explore Verity’s evidence profile for female participation and outcomes reporting in iron deficiency research.'],
  'chronic-pain': ['Chronic Pain Research in Women: Evidence Gaps', 'Explore female enrollment, sex-specific analysis and sources in Verity’s chronic pain research profile.'],
  'autoimmune-disorders': ['Women in Autoimmune Disease Research', 'See how Verity’s autoimmune disorders profile tracks female participation and sex-specific reporting.'],
};
for (const [slug, [title, description]] of Object.entries(conditionTopics)) {
  pages.push(['/conditions/' + slug, title, description]);
}

function shape(path, title, description) {
  const url = origin + path;
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url };
  if (path === '/') {
    return [
      { ...schema, '@type': 'WebSite', name: 'Verity' },
      { '@context': 'https://schema.org', '@type': 'Organization', name: 'Verity', url, logo: origin + '/assets/logo.png' },
    ];
  }
  if (path === '/gap-index') {
    return { ...schema, '@type': 'CollectionPage', mainEntity: {
      '@type': 'ItemList', itemListElement: pages.filter(([route]) => route.startsWith('/conditions/') && route !== pilot)
        .map(([route, name], index) => ({ '@type': 'ListItem', position: index + 1, url: origin + route, name })),
    } };
  }
  if (path === '/methodology') {
    return { ...schema, '@type': 'TechArticle', dateModified: '2026-12-08', author: { '@type': 'Organization', name: 'Verity' } };
  }
  if (!path.startsWith('/conditions/')) return schema;

  const crumbs = [['/', 'Home'], ['/gap-index', 'Gap Index']];
  if (path === pilot) crumbs.push(['/conditions/adhd', 'ADHD']);
  crumbs.push([path, title]);
  const breadcrumb = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(([route, name], index) => ({
      '@type': 'ListItem', position: index + 1, item: origin + route, name,
    })),
  };
  if (path !== pilot) return [schema, breadcrumb];
  return [schema, breadcrumb, {
    ...schema, '@type': 'Dataset', creator: { '@type': 'Organization', name: 'Verity', url: origin },
    temporalCoverage: '2000/2024', measurementTechnique: origin + '/methodology',
    distribution: {
      '@type': 'DataDownload', encodingFormat: 'text/csv',
      contentUrl: origin + '/assets/adhd-pilot-records.csv',
    },
  }];
}

function pageHtml(path, title, description) {
  const { document } = parseHTML(template);
  if (hasReport) document.documentElement.setAttribute('data-methodology-pdf', '');
  const context = createContext({
    document, location: { pathname: path }, VERITY_PRERENDER: true,
    requestAnimationFrame() {},
  });
  context.window = context;
  if (path === pilot || path === '/conditions/adhd') pilotData.runInContext(context);
  if (path === pilot || path === '/conditions/adhd' || path === '/methodology') research.runInContext(context);
  if (path === pilot) pilotPage.runInContext(context);
  site.runInContext(context);
  document.documentElement.classList.add('no-js');
  if (!document.querySelector('main h1')) throw new Error('Missing page heading: ' + path);

  document.title = title + ' — Verity';
  function head(tag, attributes, content) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    if (content) node.textContent = content;
    document.head.append(node);
  }
  head('meta', { name: 'description', content: description });
  if (path === '/404') {
    head('meta', { name: 'robots', content: 'noindex' });
  } else {
    const canonical = origin + path;
    head('link', { rel: 'canonical', href: canonical });
    for (const [property, content] of Object.entries({
      'og:type': 'website', 'og:url': canonical, 'og:title': document.title,
      'og:description': description, 'og:image': origin + '/assets/logo.png',
    })) head('meta', { property, content });
    head('script', { type: 'application/ld+json' }, JSON.stringify(shape(path, title, description)).replaceAll('<', '\\u003c'));
  }
  if (path === pilot || path === '/conditions/adhd') {
    head('link', { rel: 'stylesheet', href: '/css/pilot.css' });
    head('script', { defer: '', src: '/assets/adhd-pilot.js' });
  }
  if (path === pilot || path === '/conditions/adhd' || path === '/methodology') {
    head('script', { defer: '', src: '/js/pilot.js' });
  }
  if (path === pilot) head('script', { defer: '', src: '/js/adhd-pilot-page.js' });
  head('script', { defer: '', src: '/js/site.js' });
  return document.toString();
}

const output = 'dist';
rmSync(output, { recursive: true, force: true });
mkdirSync(output);
cpSync('assets', join(output, 'assets'), { recursive: true });
for (const file of ['css/site.css', 'css/redesign.css', 'css/pilot.css', 'js/site.js', 'js/pilot.js', 'js/adhd-pilot-page.js', 'js/chatbot-ui.js', 'js/legacy-links.js']) {
  mkdirSync(dirname(join(output, file)), { recursive: true });
  cpSync(file, join(output, file));
}
if (hasReport) cpSync('methodology.pdf', join(output, 'methodology.pdf'));
for (const [path, title, description] of [...pages, ['/404', 'Page not found', 'The requested Verity page does not exist.']]) {
  const file = join(output, path === '/' ? 'index.html' : path.slice(1) + '.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, pageHtml(path, title, description));
}
const sitemapPaths = pages.map(([path]) => path);
if (hasReport) sitemapPaths.push(report);
writeFileSync(join(output, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  sitemapPaths.map(path => '  <url><loc>' + origin + path + '</loc></url>').join('\n') + '\n</urlset>\n');
writeFileSync(join(output, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + origin + '/sitemap.xml\n');
console.log('Built ' + pages.length + ' public pages and a 404 page.');
