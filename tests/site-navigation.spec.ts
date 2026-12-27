import {readFileSync} from 'node:fs';
import {expect, test, type APIRequestContext, type Page} from '@playwright/test';

/**
 * Site-wide hyperlink and navigation coverage for the published AI Partner pages.
 * Internal routes and hash targets must resolve. External links are checked when
 * reachable; 401/403/429 and similar bot-protection responses are reported, not failed.
 */

const BOT_PROTECTION_STATUSES = new Set([401, 403, 405, 429, 999]);
const LOCAL_ORIGINS = new Set(['http://127.0.0.1:3000', 'http://localhost:3000']);
const PRODUCTION_HOSTS = new Set(['ai-partner.website', 'www.ai-partner.website']);

type AnchorRecord = {
  href: string;
  text: string;
  target: string | null;
  rel: string | null;
};

type ExternalReport = {
  href: string;
  status: number;
  note: string;
};

function sitemapPaths() {
  const xml = readFileSync('public/sitemap.xml', 'utf8');
  return [...xml.matchAll(/<loc>https:\/\/ai-partner\.website([^<]*)<\/loc>/g)].map((match) => match[1] || '/');
}

async function pinLanguage(page: Page, path: string) {
  await page.addInitScript((language) => {
    window.localStorage.setItem('ai-partner-language', language);
    window.localStorage.setItem('ai-partner-cookie-consent', 'accepted');
  }, path.startsWith('/en') ? 'en' : 'es');
}

async function collectAnchors(page: Page): Promise<AnchorRecord[]> {
  return page.locator('a[href]').evaluateAll((anchors) =>
    anchors.map((anchor) => ({
      href: (anchor as HTMLAnchorElement).href,
      text: (anchor.textContent ?? '').replace(/\s+/g, ' ').trim(),
      target: anchor.getAttribute('target'),
      rel: anchor.getAttribute('rel'),
    })),
  );
}

function localPath(href: string) {
  const url = new URL(href);
  if (LOCAL_ORIGINS.has(url.origin) || PRODUCTION_HOSTS.has(url.hostname)) {
    return `${url.pathname}${url.search}${url.hash}`;
  }
  return null;
}

async function checkExternal(request: APIRequestContext, href: string): Promise<ExternalReport> {
  try {
    const response = await request.get(href, {
      maxRedirects: 5,
      timeout: 20_000,
      headers: {
        'user-agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
      },
    });
    const status = response.status();
    if (status < 400) {
      return {href, status, note: 'reachable'};
    }
    if (BOT_PROTECTION_STATUSES.has(status)) {
      return {href, status, note: `bot-protection ${status}`};
    }
    return {href, status, note: `unexpected status ${status}`};
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {href, status: 0, note: `unreachable or blocked: ${message}`};
  }
}

test.describe('AI Partner hyperlinks and full site navigation', () => {
  test('every published route returns 200 and exposes working internal links and hash targets', async ({
    page,
    request,
  }) => {
    test.setTimeout(180_000);

    const paths = sitemapPaths();
    expect(paths.length).toBeGreaterThan(20);

    const seenInternal = new Set<string>();
    const seenExternal = new Set<string>();
    const externalReports: ExternalReport[] = [];
    const failures: string[] = [];

    for (const path of paths) {
      await pinLanguage(page, path);
      const response = await page.goto(path);
      expect(response, path).not.toBeNull();
      expect(response!.status(), path).toBe(200);
      await expect(page.locator('header')).toBeVisible();
      await expect(page.locator('footer')).toBeVisible();

      for (const anchor of await collectAnchors(page)) {
        if (!anchor.href || anchor.href.startsWith('javascript:')) {
          failures.push(`${path} has an empty or script href`);
          continue;
        }

        if (anchor.href.startsWith('mailto:')) {
          expect(anchor.href, `${path} mailto`).toMatch(/^mailto:[^@\s]+@[^@\s]+$/);
          continue;
        }

        if (anchor.href.startsWith('tel:')) {
          expect(anchor.href, `${path} tel`).toMatch(/^tel:\+?[0-9]+$/);
          continue;
        }

        if (anchor.target === '_blank') {
          const rel = (anchor.rel ?? '').toLowerCase();
          if (!rel.includes('noreferrer') && !rel.includes('noopener')) {
            failures.push(`${path} -> ${anchor.href} is missing rel=noreferrer/noopener`);
          }
        }

        const pathname = localPath(anchor.href);
        if (pathname) {
          const key = pathname;
          if (seenInternal.has(key)) continue;
          seenInternal.add(key);

          const url = new URL(anchor.href);
          const targetPath = `${url.pathname}${url.search}` || '/';
          const targetResponse = await request.get(targetPath);
          if (targetResponse.status() !== 200) {
            failures.push(`${path} -> ${targetPath} returned ${targetResponse.status()}`);
            continue;
          }

          if (url.hash) {
            await pinLanguage(page, targetPath);
            await page.goto(`${targetPath}${url.hash}`);
            const section = page.locator(url.hash);
            if ((await section.count()) === 0) {
              failures.push(`${path} -> ${targetPath}${url.hash} is missing the hash target`);
            } else {
              await expect(section.first(), `${targetPath}${url.hash}`).toBeVisible();
            }
          }
          continue;
        }

        if (anchor.href.startsWith('http://') || anchor.href.startsWith('https://')) {
          if (seenExternal.has(anchor.href)) continue;
          seenExternal.add(anchor.href);
          const report = await checkExternal(request, anchor.href);
          externalReports.push(report);
          if (report.status >= 400 && !BOT_PROTECTION_STATUSES.has(report.status)) {
            failures.push(`${path} -> ${anchor.href} ${report.note}`);
          }
        }
      }
    }

    test.info().annotations.push({
      type: 'external-links',
      description: externalReports.map((report) => `${report.href} [${report.status}] ${report.note}`).join(' | ') || 'none',
    });
    console.log('External link report:');
    for (const report of externalReports) {
      console.log(`- ${report.href} [${report.status}] ${report.note}`);
    }

    expect(seenInternal.size, 'internal links discovered').toBeGreaterThan(10);
    expect(failures, failures.join('\n')).toEqual([]);
  });

  test('header, footer, hero CTAs, and language switching navigate the published site', async ({page}) => {
    test.setTimeout(90_000);
    await page.addInitScript(() => {
      if (!window.localStorage.getItem('ai-partner-language')) {
        window.localStorage.setItem('ai-partner-language', 'es');
      }
      window.localStorage.setItem('ai-partner-cookie-consent', 'accepted');
    });
    await page.goto('/');

    await page.getByRole('navigation', {name: 'Navegación principal'}).getByRole('link', {name: 'Cómo funciona'}).click();
    await expect(page).toHaveURL(/#proceso$/);
    await expect(page.locator('#proceso')).toBeVisible();

    await page.getByRole('navigation', {name: 'Navegación principal'}).getByRole('link', {name: 'Planes'}).click();
    await expect(page).toHaveURL(/\/precios\/?$/);
    await expect(page.getByRole('heading', {level: 1})).toBeVisible();

    await page.getByRole('navigation', {name: 'Navegación principal'}).getByRole('link', {name: 'Rubros'}).click();
    await expect(page).toHaveURL(/#rubros$/);
    await expect(page.locator('#rubros')).toBeVisible();

    await page.getByRole('navigation', {name: 'Navegación principal'}).getByRole('link', {name: 'Blog'}).click();
    await expect(page).toHaveURL(/\/blog\/?$/);

    await page.getByRole('navigation', {name: 'Navegación principal'}).getByRole('link', {name: 'Diagnóstico'}).click();
    await expect(page).toHaveURL(/\/diagnostico\/?$/);

    await page.goto('/');
    await page.getByRole('link', {name: 'Ver planes y precios'}).click();
    await expect(page).toHaveURL(/\/precios\/?$/);

    const demoCta = page.locator('header').getByRole('link', {name: /Probá la demo|Try the demo/});
    await expect(demoCta).toHaveAttribute('href', /wa\.me\/59177056858/);
    await expect(demoCta).toHaveAttribute('target', '_blank');
    await expect(demoCta).toHaveAttribute('rel', /noreferrer|noopener/);

    await page.goto('/');
    const footer = page.locator('footer');
    await footer.getByRole('link', {name: 'Inicio'}).click();
    await expect(page).toHaveURL(/\/$/);

    await footer.getByRole('link', {name: 'Agentes'}).click();
    await expect(page.locator('#agentes')).toBeVisible();

    await page.goto('/');
    await footer.getByRole('link', {name: 'Preguntas frecuentes'}).click();
    await expect(page.locator('#preguntas')).toBeVisible();

    await page.goto('/');
    await footer.getByRole('link', {name: 'Contacto'}).click();
    await expect(page.locator('#contacto')).toBeVisible();

    await page.goto('/');
    await footer.getByRole('link', {name: 'Tecnología'}).click();
    await expect(page).toHaveURL(/\/tecnologias\/?$/);

    await page.goto('/');
    await footer.getByRole('link', {name: 'Privacidad'}).click();
    await expect(page).toHaveURL(/\/privacidad\/?$/);

    await page.goto('/');
    await footer.getByRole('link', {name: /Escribinos por WhatsApp/}).click({trial: true});
    await expect(footer.getByRole('link', {name: /Escribinos por WhatsApp/})).toHaveAttribute(
      'href',
      /https:\/\/wa\.me\/59177056858\?text=/,
    );

    await page.goto('/');
    await page.getByRole('button', {name: 'English'}).click();
    await expect(page).toHaveURL(/\/en\/?$/);
    await expect(page.getByRole('heading', {name: /Your business answering WhatsApp/i})).toBeVisible();

    await page.getByRole('navigation', {name: 'Main navigation'}).getByRole('link', {name: 'Plans', exact: true}).click();
    await expect(page).toHaveURL(/\/en\/precios\/?$/);

    await page.goto('/en/');
    await page.locator('footer').getByRole('link', {name: 'Privacy'}).click();
    await expect(page).toHaveURL(/\/en\/privacy\/?$/);
  });

  test('mobile menu exposes the same primary destinations', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844});
    await pinLanguage(page, '/en/');
    await page.goto('/en/');

    await page.getByRole('button', {name: 'Open or close menu'}).click();
    const mobileNav = page.getByRole('navigation', {name: 'Main navigation'});
    await expect(mobileNav.getByRole('link', {name: 'How it works'})).toBeVisible();
    await expect(mobileNav.getByRole('link', {name: 'Plans', exact: true})).toBeVisible();
    await expect(mobileNav.getByRole('link', {name: 'Industries'})).toBeVisible();
    await expect(mobileNav.getByRole('link', {name: 'Blog', exact: true})).toBeVisible();
    await expect(mobileNav.getByRole('link', {name: 'Get started'})).toBeVisible();

    await mobileNav.getByRole('link', {name: 'How it works'}).click();
    await expect(page).toHaveURL(/\/en\/#proceso$/);
    await expect(page.locator('#proceso')).toBeVisible();
  });
});
